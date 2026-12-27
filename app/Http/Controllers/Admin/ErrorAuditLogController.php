<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ErrorAuditLog;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ErrorAuditLogController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorizeAccess($request);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'level' => ['nullable', 'string', 'in:all,warning,error,critical'],
            'source' => ['nullable', 'string', 'max:100'],
            'date_from' => ['nullable', 'date'],
            'date_to' => ['nullable', 'date'],
        ]);

        $search = trim((string) ($filters['search'] ?? ''));
        $level = $filters['level'] ?? 'all';
        $source = trim((string) ($filters['source'] ?? ''));
        $dateFrom = $filters['date_from'] ?? '';
        $dateTo = $filters['date_to'] ?? '';

        $logs = ErrorAuditLog::query()
            ->with([
                'user:id,name,email',
                'owner:id,name,email,company_name',
            ])
            ->when($level !== 'all', fn ($query) => $query->where('level', $level))
            ->when($source !== '', fn ($query) => $query->where('source', $source))
            ->when($dateFrom !== '', fn ($query) => $query->whereDate('created_at', '>=', $dateFrom))
            ->when($dateTo !== '', fn ($query) => $query->whereDate('created_at', '<=', $dateTo))
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($builder) use ($search): void {
                    $builder->where('message', 'like', "%{$search}%")
                        ->orWhere('exception_class', 'like', "%{$search}%")
                        ->orWhere('url', 'like', "%{$search}%")
                        ->orWhere('file', 'like', "%{$search}%")
                        ->orWhereHas('user', function ($userQuery) use ($search): void {
                            $userQuery->where('name', 'like', "%{$search}%")
                                ->orWhere('email', 'like', "%{$search}%");
                        })
                        ->orWhereHas('owner', function ($ownerQuery) use ($search): void {
                            $ownerQuery->where('name', 'like', "%{$search}%")
                                ->orWhere('email', 'like', "%{$search}%")
                                ->orWhere('company_name', 'like', "%{$search}%");
                        });
                });
            })
            ->orderByDesc('created_at')
            ->paginate(25)
            ->withQueryString()
            ->through(fn (ErrorAuditLog $log): array => [
                'id' => $log->id,
                'level' => $log->level,
                'source' => $log->source,
                'exception_class' => $log->exception_class,
                'message' => $log->message,
                'file' => $log->file,
                'line' => $log->line,
                'url' => $log->url,
                'http_method' => $log->http_method,
                'status_code' => $log->status_code,
                'ip_address' => $log->ip_address,
                'user_agent' => $log->user_agent,
                'context' => $log->context ?? [],
                'stack_trace' => $log->stack_trace,
                'created_at' => $log->created_at?->toIso8601String(),
                'user' => $log->user ? [
                    'id' => $log->user->id,
                    'name' => $log->user->name,
                    'email' => $log->user->email,
                ] : null,
                'owner' => $log->owner ? [
                    'id' => $log->owner->id,
                    'name' => $log->owner->name,
                    'email' => $log->owner->email,
                    'company_name' => $log->owner->company_name,
                ] : null,
            ]);

        $sources = ErrorAuditLog::query()
            ->whereNotNull('source')
            ->distinct()
            ->orderBy('source')
            ->pluck('source')
            ->values();

        return Inertia::render('admin/log-audit/index', [
            'filters' => [
                'search' => $search,
                'level' => $level,
                'source' => $source,
                'date_from' => $dateFrom,
                'date_to' => $dateTo,
            ],
            'logs' => $logs,
            'sources' => $sources,
        ]);
    }

    public function destroy(Request $request, ErrorAuditLog $errorAuditLog): RedirectResponse
    {
        $this->authorizeAccess($request);

        $errorAuditLog->delete();

        return redirect()->route('admin.log-audit.index')
            ->with('success', 'Log error berhasil dihapus.');
    }

    private function authorizeAccess(Request $request): void
    {
        abort_unless($request->user()?->isSuperAdmin(), 403);
    }
}
