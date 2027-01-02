<?php

namespace App\Http\Controllers\Hris;

use App\Http\Controllers\Controller;
use App\Models\CompanySetting;
use App\Models\Division;
use App\Models\Employee;
use App\Models\EmployeeActivityNote;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class ActivityNoteController extends Controller
{
    public function index(Request $request): Response
    {
        $ownerId = $request->user()->accountOwnerId();
        [$filters, $notes] = $this->queryNotes($request, $ownerId);

        $rows = $this->groupByEmployee($notes);

        $employees = Employee::query()
            ->where('user_id', $ownerId)
            ->orderBy('first_name')
            ->orderBy('last_name')
            ->get(['id', 'employee_code', 'first_name', 'last_name'])
            ->map(fn (Employee $employee): array => [
                'id' => $employee->id,
                'label' => $employee->employee_code.' - '.$employee->full_name,
            ])
            ->values();

        $divisions = Division::query()
            ->where('user_id', $ownerId)
            ->where('is_active', true)
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (Division $division): array => [
                'id' => $division->id,
                'name' => $division->name,
            ])
            ->values();

        return Inertia::render('hris/activity-notes/index', [
            'filters' => $filters,
            'rows' => $rows,
            'employees' => $employees,
            'divisions' => $divisions,
            'summary' => [
                'total_employees' => count($rows),
                'total_notes' => $notes->count(),
            ],
        ]);
    }

    public function exportPdf(Request $request): HttpResponse
    {
        $ownerId = $request->user()->accountOwnerId();
        [$filters, $notes] = $this->queryNotes($request, $ownerId);

        $groups = $this->groupByEmployee($notes);
        $companySetting = CompanySetting::query()
            ->withoutGlobalScopes()
            ->where('user_id', $ownerId)
            ->first();

        $startLabel = Carbon::parse($filters['start_date'])->locale('id')->translatedFormat('d F Y');
        $endLabel = Carbon::parse($filters['end_date'])->locale('id')->translatedFormat('d F Y');
        $filename = sprintf(
            'Summary_Catatan_Aktivitas_%s_sd_%s.pdf',
            $filters['start_date'],
            $filters['end_date'],
        );

        $pdf = Pdf::loadView('hris/activity_notes/summary_pdf', [
            'companyName' => $companySetting?->name ?: config('app.name', 'Eduja Corporate'),
            'companyAddress' => $companySetting?->location_address,
            'periodLabel' => $filters['start_date'] === $filters['end_date'] ? $startLabel : "{$startLabel} s/d {$endLabel}",
            'generatedAtLabel' => now()->locale('id')->translatedFormat('d F Y H:i'),
            'groups' => $groups,
            'totalEmployees' => count($groups),
            'totalNotes' => $notes->count(),
        ])->setPaper('a4', 'portrait');

        return $pdf->download($filename);
    }

    /**
     * @return array{0: array<string, string>, 1: Collection<int, EmployeeActivityNote>}
     */
    private function queryNotes(Request $request, int $ownerId): array
    {
        $validated = $request->validate([
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'employee_id' => ['nullable', 'integer', Rule::exists('employees', 'id')->where('user_id', $ownerId)],
            'division_id' => ['nullable', 'integer', Rule::exists('divisions', 'id')->where('user_id', $ownerId)],
            'search' => ['nullable', 'string', 'max:100'],
        ]);

        $startDate = $validated['start_date'] ?? now()->startOfMonth()->toDateString();
        $endDate = $validated['end_date'] ?? now()->toDateString();

        $filters = [
            'start_date' => $startDate,
            'end_date' => $endDate,
            'employee_id' => isset($validated['employee_id']) ? (string) $validated['employee_id'] : '',
            'division_id' => isset($validated['division_id']) ? (string) $validated['division_id'] : '',
            'search' => trim((string) ($validated['search'] ?? '')),
        ];

        $notes = EmployeeActivityNote::query()
            ->with([
                'employee:id,employee_code,first_name,last_name,division_id,position_id',
                'employee.division:id,name',
                'employee.position:id,name',
            ])
            ->where('user_id', $ownerId)
            ->whereDate('activity_date', '>=', $filters['start_date'])
            ->whereDate('activity_date', '<=', $filters['end_date'])
            ->when($filters['employee_id'] !== '', fn ($q) => $q->where('employee_id', $filters['employee_id']))
            ->when($filters['division_id'] !== '', fn ($q) => $q->whereHas('employee', fn ($emp) => $emp->where('division_id', $filters['division_id'])))
            ->when($filters['search'] !== '', function ($q) use ($filters): void {
                $like = '%'.$filters['search'].'%';
                $q->where(function ($sub) use ($like): void {
                    $sub->where('title', 'like', $like)
                        ->orWhere('description', 'like', $like)
                        ->orWhereHas('employee', function ($emp) use ($like): void {
                            $emp->where('first_name', 'like', $like)
                                ->orWhere('last_name', 'like', $like)
                                ->orWhere('employee_code', 'like', $like);
                        });
                });
            })
            ->orderByDesc('activity_date')
            ->orderByDesc('start_time')
            ->orderByDesc('id')
            ->get();

        return [$filters, $notes];
    }

    /**
     * @param  Collection<int, EmployeeActivityNote>  $notes
     * @return list<array<string, mixed>>
     */
    private function groupByEmployee(Collection $notes): array
    {
        return $notes
            ->groupBy('employee_id')
            ->map(function (Collection $employeeNotes): array {
                /** @var EmployeeActivityNote $first */
                $first = $employeeNotes->first();
                $employee = $first->employee;

                $timeline = $employeeNotes
                    ->sortByDesc(fn (EmployeeActivityNote $n) => ($n->activity_date?->format('Y-m-d') ?? '').' '.($n->start_time ?? '00:00').' '.str_pad((string) $n->id, 10, '0', STR_PAD_LEFT))
                    ->values()
                    ->map(fn (EmployeeActivityNote $n): array => [
                        'id' => $n->id,
                        'activity_date' => $n->activity_date?->format('Y-m-d'),
                        'date_label' => $n->activity_date
                            ? $n->activity_date->copy()->locale('id')->translatedFormat('d F Y')
                            : '-',
                        'title' => $n->title,
                        'description' => $n->description,
                        'start_time' => $n->start_time ? substr((string) $n->start_time, 0, 5) : null,
                        'end_time' => $n->end_time ? substr((string) $n->end_time, 0, 5) : null,
                        'created_at' => $n->created_at?->toIso8601String(),
                    ])
                    ->all();

                $activeDays = $employeeNotes
                    ->map(fn (EmployeeActivityNote $n) => $n->activity_date?->format('Y-m-d'))
                    ->filter()
                    ->unique()
                    ->count();

                return [
                    'employee_id' => $first->employee_id,
                    'employee_code' => $employee?->employee_code ?? '-',
                    'employee_name' => $employee?->full_name ?? '-',
                    'division_name' => $employee?->division?->name ?? '-',
                    'position_name' => $employee?->position?->name ?? '-',
                    'notes_count' => $employeeNotes->count(),
                    'active_days_count' => $activeDays,
                    'latest_date' => $first->activity_date?->format('Y-m-d'),
                    'latest_date_label' => $first->activity_date
                        ? $first->activity_date->copy()->locale('id')->translatedFormat('d M Y')
                        : '-',
                    'latest_title' => $first->title,
                    'timeline' => $timeline,
                ];
            })
            ->sortByDesc('latest_date')
            ->values()
            ->all();
    }
}
