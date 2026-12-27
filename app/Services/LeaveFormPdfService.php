<?php

namespace App\Services;

use App\Models\CompanySetting;
use App\Models\EmployeeLeaveBalance;
use App\Models\LeaveRequest;
use Barryvdh\DomPDF\Facade\Pdf;
use Barryvdh\DomPDF\PDF as DomPdfInstance;
use Carbon\Carbon;

class LeaveFormPdfService
{
    /**
     * Build the leave request PDF matching the standard company leave form layout.
     *
     * @param  array{with_backup?: bool, backup_name?: string|null, backup_position?: string|null, backup_tasks?: string|null}  $options
     * @return array{pdf: DomPdfInstance, filename: string}
     */
    public function make(LeaveRequest $leave, array $options = []): array
    {
        $leave->loadMissing([
            'employee.position',
            'employee.division',
            'employee.subCompany',
            'approver',
            'firstApprover',
        ]);

        $employee = $leave->employee;
        $subCompany = $employee?->subCompany;
        $companySetting = CompanySetting::query()
            ->withoutGlobalScopes()
            ->where('user_id', $leave->user_id)
            ->first();

        $logoFullPath = ! empty($companySetting?->logo_path)
            ? public_path('storage/'.$companySetting->logo_path)
            : null;
        if ($logoFullPath && ! is_file($logoFullPath)) {
            $logoFullPath = null;
        }

        $companyName = $subCompany?->name ?: ($companySetting?->name ?: config('app.name', 'Perusahaan'));
        $companyAddress = $subCompany?->address ?: ($companySetting?->location_address ?: $companySetting?->address ?? null);
        $companyPhone = $subCompany?->phone ?: ($companySetting?->phone ?? null);
        $companyEmail = $subCompany?->email ?: ($companySetting?->email ?? null);
        $companyWebsite = $companySetting?->website ?? null;

        $startDate = $leave->start_date ? Carbon::parse($leave->start_date) : null;
        $endDate = $leave->end_date ? Carbon::parse($leave->end_date) : null;
        $submittedDate = $leave->created_at ? Carbon::parse($leave->created_at) : null;
        $returnDate = $this->resolveReturnDate($endDate);

        $totalDays = (float) $leave->total_days;
        $balance = $this->resolveBalanceSummary($leave, $totalDays);

        $withBackup = (bool) ($options['with_backup'] ?? false);
        $backupName = trim((string) ($options['backup_name'] ?? ''));
        $backupPosition = trim((string) ($options['backup_position'] ?? ''));
        $backupTasks = trim((string) ($options['backup_tasks'] ?? ''));

        $codePart = preg_replace('/[^A-Za-z0-9_-]/', '_', (string) ($employee?->employee_code ?: $leave->id));
        $datePart = $startDate ? $startDate->format('Y-m-d') : now()->format('Y-m-d');
        $filename = sprintf('Formulir_Cuti_%s_%s.pdf', $codePart, $datePart);

        $leaveTypeLabels = [
            'annual' => 'Cuti Tahunan (Annual Leave)',
            'sick' => 'Izin Sakit (Sick Leave)',
            'unpaid' => 'Izin Tanpa Gaji (Unpaid Leave)',
            'other' => 'Cuti Khusus (Special Leave)',
        ];

        $approverName = $leave->approver?->name ?: $leave->firstApprover?->name;

        $pdf = Pdf::loadView('hris.leaves.form_pdf', [
            'leave' => $leave,
            'employee' => $employee,
            'companyName' => $companyName,
            'companyAddress' => $companyAddress,
            'companyPhone' => $companyPhone,
            'companyEmail' => $companyEmail,
            'companyWebsite' => $companyWebsite,
            'logoFullPath' => $logoFullPath,
            'submittedDateLabel' => $this->formatIndonesianDate($submittedDate),
            'startDateLabel' => $this->formatIndonesianDate($startDate),
            'endDateLabel' => $this->formatIndonesianDate($endDate),
            'returnDateLabel' => $this->formatIndonesianDate($returnDate),
            'totalDaysLabel' => $this->formatDays($totalDays),
            'leaveTypeLabel' => $leaveTypeLabels[$leave->leave_type] ?? ucfirst((string) $leave->leave_type),
            'approverName' => $approverName,
            'approvedAtLabel' => $leave->approved_at ? $this->formatIndonesianDate(Carbon::parse($leave->approved_at)) : null,
            'balance' => $balance,
            'withBackup' => $withBackup,
            'backupName' => $backupName !== '' ? $backupName : null,
            'backupPosition' => $backupPosition !== '' ? $backupPosition : null,
            'backupTasks' => $backupTasks !== '' ? $backupTasks : null,
        ])->setPaper('a4', 'portrait');

        return [
            'pdf' => $pdf,
            'filename' => $filename,
        ];
    }

    /**
     * @return array{before: string|null, taken: string, after: string|null, has_balance: bool}
     */
    private function resolveBalanceSummary(LeaveRequest $leave, float $totalDays): array
    {
        if (! $leave->start_date) {
            return [
                'before' => null,
                'taken' => $this->formatDays($totalDays),
                'after' => null,
                'has_balance' => false,
            ];
        }

        $record = EmployeeLeaveBalance::query()
            ->withoutGlobalScopes()
            ->where('employee_id', $leave->employee_id)
            ->where('leave_type', $leave->leave_type)
            ->where('year', $leave->start_date->year)
            ->first();

        if (! $record) {
            return [
                'before' => null,
                'taken' => $this->formatDays($totalDays),
                'after' => null,
                'has_balance' => false,
            ];
        }

        $remaining = $record->remainingBalance();
        if ($leave->status === 'approved') {
            $before = $remaining + $totalDays;
            $after = $remaining;
        } else {
            $before = $remaining;
            $after = max(0, $remaining - $totalDays);
        }

        return [
            'before' => $this->formatDays($before),
            'taken' => $this->formatDays($totalDays),
            'after' => $this->formatDays($after),
            'has_balance' => true,
        ];
    }

    private function resolveReturnDate(?Carbon $endDate): ?Carbon
    {
        if (! $endDate) {
            return null;
        }

        $next = $endDate->copy()->addDay();
        while ($next->isWeekend()) {
            $next->addDay();
        }

        return $next;
    }

    private function formatIndonesianDate(?Carbon $date): string
    {
        if (! $date) {
            return '-';
        }

        return $date->copy()->locale('id')->translatedFormat('d F Y');
    }

    private function formatDays(float $days): string
    {
        if (abs($days - round($days)) < 0.001) {
            return (string) (int) round($days);
        }

        return rtrim(rtrim(number_format($days, 2, ',', '.'), '0'), ',');
    }
}
