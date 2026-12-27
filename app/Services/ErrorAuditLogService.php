<?php

namespace App\Services;

use App\Models\ErrorAuditLog;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

class ErrorAuditLogService
{
    private const MAX_MESSAGE_LENGTH = 5000;

    private const MAX_TRACE_LENGTH = 12000;

    /**
     * Sensitive keys excluded from stored request/context payloads.
     *
     * @var list<string>
     */
    private const REDACTED_KEYS = [
        'password',
        'password_confirmation',
        'current_password',
        'token',
        'access_token',
        'refresh_token',
        'api_key',
        'secret',
        'pin',
        'authorization',
        'cookie',
        'set-cookie',
    ];

    /**
     * Persist an exception into error_audit_logs without risking recursive failures.
     *
     * @param  array<string, mixed>  $context
     */
    public function record(
        \Throwable $exception,
        ?Request $request = null,
        array $context = [],
        string $level = 'error',
        ?string $source = null,
    ): ?ErrorAuditLog {
        try {
            $user = $request?->user();
            $statusCode = $exception instanceof HttpExceptionInterface
                ? $exception->getStatusCode()
                : null;

            $resolvedSource = $source ?? ($request?->is('api/*') ? 'api' : ($request ? 'web' : 'console'));

            $safeContext = $this->sanitizeContext(array_filter([
                ...$context,
                'route' => $request?->route()?->getName(),
            ], fn (mixed $value): bool => $value !== null));

            return ErrorAuditLog::query()->create([
                'level' => in_array($level, ['warning', 'error', 'critical'], true) ? $level : 'error',
                'source' => Str::limit($resolvedSource, 100, ''),
                'exception_class' => Str::limit($exception::class, 255, ''),
                'message' => Str::limit($exception->getMessage() ?: class_basename($exception), self::MAX_MESSAGE_LENGTH, '...'),
                'file' => Str::limit($exception->getFile(), 500, ''),
                'line' => $exception->getLine(),
                'url' => $request ? Str::limit($request->fullUrl(), 2000, '') : null,
                'http_method' => $request?->method(),
                'status_code' => $statusCode,
                'user_id' => $user?->id,
                'owner_id' => $user?->accountOwnerId(),
                'ip_address' => $request?->ip(),
                'user_agent' => $request ? Str::limit((string) $request->userAgent(), 1000, '') : null,
                'context' => $safeContext === [] ? null : $safeContext,
                'stack_trace' => Str::limit($exception->getTraceAsString(), self::MAX_TRACE_LENGTH, "\n...[truncated]"),
            ]);
        } catch (\Throwable) {
            return null;
        }
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function sanitizeContext(array $data): array
    {
        $sanitized = [];

        foreach ($data as $key => $value) {
            $normalizedKey = strtolower((string) $key);

            if (in_array($normalizedKey, self::REDACTED_KEYS, true) || str_contains($normalizedKey, 'password') || str_contains($normalizedKey, 'secret') || str_contains($normalizedKey, 'token')) {
                $sanitized[$key] = '[REDACTED]';
                continue;
            }

            if (is_array($value)) {
                $sanitized[$key] = $this->sanitizeContext($value);
                continue;
            }

            if (is_scalar($value) || $value === null) {
                $sanitized[$key] = $value;
                continue;
            }

            $sanitized[$key] = (string) json_encode($value);
        }

        return $sanitized;
    }
}
