<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Concerns\InteractsWithMobileApiResponse;
use App\Http\Controllers\Api\Mobile\V1\Concerns\InteractsWithSelfService;
use App\Http\Controllers\Controller;
use App\Models\EmployeeActivityNote;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class PortalActivityNoteController extends Controller
{
    use InteractsWithMobileApiResponse, InteractsWithSelfService;

    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $employee = $this->resolveRequiredSelfServiceEmployee($user);
        $timezone = $this->deviceTimezone($request);

        $validated = $request->validate([
            'date' => ['nullable', 'date'],
        ]);

        $date = $validated['date'] ?? Carbon::today($timezone)->toDateString();

        $notes = EmployeeActivityNote::query()
            ->where('employee_id', $employee->id)
            ->whereDate('activity_date', $date)
            ->orderByDesc('id')
            ->get();

        return $this->success([
            'date' => $date,
            'items' => $notes->map(fn (EmployeeActivityNote $note) => $this->payload($note))->values(),
        ], 'Catatan aktivitas berhasil dimuat.');
    }

    public function store(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $employee = $this->resolveRequiredSelfServiceEmployee($user);
        $timezone = $this->deviceTimezone($request);

        $validated = $request->validate([
            'activity_date' => ['nullable', 'date'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:5000'],
            'start_time' => ['nullable', 'date_format:H:i'],
            'end_time' => ['nullable', 'date_format:H:i', 'after_or_equal:start_time'],
        ]);

        $note = EmployeeActivityNote::query()->create([
            'user_id' => $user->accountOwnerId(),
            'employee_id' => $employee->id,
            'activity_date' => $validated['activity_date'] ?? Carbon::today($timezone)->toDateString(),
            'title' => trim($validated['title']),
            'description' => trim($validated['description']),
            'start_time' => $validated['start_time'] ?? null,
            'end_time' => $validated['end_time'] ?? null,
        ]);

        return $this->success($this->payload($note), 'Catatan aktivitas berhasil disimpan.', 201);
    }

    public function destroy(Request $request, EmployeeActivityNote $note): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $employee = $this->resolveRequiredSelfServiceEmployee($user);
        abort_unless($note->employee_id === $employee->id, 404);

        $note->delete();

        return $this->success(null, 'Catatan aktivitas berhasil dihapus.');
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(EmployeeActivityNote $note): array
    {
        return [
            'id' => $note->id,
            'employee_id' => $note->employee_id,
            'activity_date' => $note->activity_date?->format('Y-m-d'),
            'title' => $note->title,
            'description' => $note->description,
            'start_time' => $note->start_time ? substr((string) $note->start_time, 0, 5) : null,
            'end_time' => $note->end_time ? substr((string) $note->end_time, 0, 5) : null,
            'created_at' => $note->created_at?->toIso8601String(),
        ];
    }

    private function deviceTimezone(Request $request): string
    {
        $timezone = (string) $request->header('X-Timezone', config('app.timezone'));

        return in_array($timezone, timezone_identifiers_list(), true)
            ? $timezone
            : config('app.timezone');
    }
}
