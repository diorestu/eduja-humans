<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Formulir Permohonan Cuti Karyawan</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 18mm 18mm 18mm 18mm;
        }

        * {
            box-sizing: border-box;
        }

        body {
            font-family: DejaVu Serif, Georgia, "Times New Roman", serif;
            font-size: 10.5pt;
            color: #111827;
            margin: 0;
            padding: 0;
            line-height: 1.4;
        }

        .letterhead {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 8px;
        }

        .letterhead-logo {
            width: 96px;
            vertical-align: middle;
            padding-right: 12px;
        }

        .letterhead-logo img {
            max-width: 88px;
            max-height: 68px;
            object-fit: contain;
        }

        .letterhead-info {
            vertical-align: middle;
            color: #1e3a5f;
        }

        .company-name {
            font-size: 12.5pt;
            font-weight: bold;
            text-transform: uppercase;
            margin: 0 0 2px 0;
            letter-spacing: 0.3px;
        }

        .company-meta {
            font-size: 9pt;
            line-height: 1.35;
            margin: 0;
        }

        .double-rule {
            border-top: 2px solid #1e3a5f;
            border-bottom: 1px solid #1e3a5f;
            height: 2px;
            margin: 6px 0 18px 0;
        }

        .doc-title {
            text-align: center;
            font-size: 13pt;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.6px;
            margin: 0 0 14px 0;
            color: #0f172a;
        }

        .section-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 16px;
            border: 1px solid #1f2937;
        }

        .section-table th.section-header {
            background-color: #1e2433;
            color: #ffffff;
            text-align: center;
            font-size: 10pt;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            padding: 7px 10px;
            border: 1px solid #1f2937;
        }

        .section-table td {
            border: 1px solid #374151;
            padding: 6px 10px;
            vertical-align: top;
            font-size: 10pt;
        }

        .label-cell {
            width: 34%;
            font-weight: normal;
            color: #111827;
        }

        .colon-cell {
            width: 3%;
            text-align: center;
            border-right: none !important;
            padding-left: 4px !important;
            padding-right: 4px !important;
        }

        .value-cell {
            width: 63%;
            border-left: none !important;
        }

        .reason-box {
            min-height: 76px;
            padding: 10px 12px !important;
            white-space: pre-line;
        }

        .reason-type {
            font-size: 9pt;
            font-weight: bold;
            color: #374151;
            margin-bottom: 4px;
        }

        .backup-tasks-cell {
            min-height: 46px;
            white-space: pre-line;
        }

        .fill-line {
            border-bottom: 1px dotted #9ca3af;
            height: 16px;
            width: 100%;
        }

        .sign-table {
            width: 82%;
            margin: 26px auto 0 auto;
            border-collapse: collapse;
        }

        .sign-table.three-cols {
            width: 100%;
        }

        .sign-table th {
            background-color: #1e2433;
            color: #ffffff;
            text-align: center;
            font-size: 9.5pt;
            font-weight: normal;
            padding: 6px 8px;
            border: 1px solid #1f2937;
        }

        .sign-table td {
            border: 1px solid #374151;
            height: 88px;
            vertical-align: bottom;
            text-align: center;
            padding: 8px;
            font-size: 9.5pt;
        }

        .sign-name {
            font-weight: bold;
            text-decoration: underline;
        }

        .sign-date {
            font-size: 8.5pt;
            color: #4b5563;
            margin-top: 2px;
        }

        .hrd-note {
            margin-top: 34px;
            font-size: 9pt;
            color: #111827;
        }

        .hrd-note-title {
            margin: 0 0 6px 0;
            font-style: italic;
        }

        .hrd-table {
            border-collapse: collapse;
            width: 58%;
        }

        .hrd-table td {
            padding: 2px 4px 2px 0;
            font-size: 9pt;
        }

        .hrd-label {
            width: 58%;
        }

        .hrd-colon {
            width: 5%;
            text-align: center;
        }

        .hrd-val {
            width: 24%;
            border-bottom: 1px dotted #9ca3af;
            text-align: center;
        }

        .hrd-unit {
            width: 13%;
            padding-left: 6px !important;
        }

        .status-note {
            margin-top: 8px;
            font-size: 8pt;
            color: #4b5563;
        }
    </style>
</head>
<body>
    <table class="letterhead">
        <tr>
            @if ($logoFullPath)
                <td class="letterhead-logo">
                    <img src="{{ $logoFullPath }}" alt="Logo">
                </td>
            @endif
            <td class="letterhead-info">
                <p class="company-name">{{ $companyName }}</p>
                @if ($companyAddress)
                    <p class="company-meta">{{ $companyAddress }}</p>
                @endif
                @if ($companyPhone || $companyWebsite)
                    <p class="company-meta">
                        @if ($companyPhone)
                            Telp/Fax : {{ $companyPhone }}
                        @endif
                        @if ($companyPhone && $companyWebsite)
                            ,
                        @endif
                        @if ($companyWebsite)
                            Website : {{ $companyWebsite }}
                        @endif
                    </p>
                @endif
                @if ($companyEmail)
                    <p class="company-meta">E-mail : {{ $companyEmail }}</p>
                @endif
            </td>
        </tr>
    </table>

    <div class="double-rule"></div>

    <h1 class="doc-title">Formulir Permohonan Cuti Karyawan</h1>

    <table class="section-table">
        <tr>
            <th colspan="3" class="section-header">Data Karyawan</th>
        </tr>
        <tr>
            <td class="label-cell">Nama Lengkap</td>
            <td class="colon-cell">:</td>
            <td class="value-cell">{{ $employee?->full_name ?? '-' }}</td>
        </tr>
        <tr>
            <td class="label-cell">No. Induk Karyawan</td>
            <td class="colon-cell">:</td>
            <td class="value-cell">{{ $employee?->employee_code ?? '-' }}</td>
        </tr>
        <tr>
            <td class="label-cell">Jabatan</td>
            <td class="colon-cell">:</td>
            <td class="value-cell">{{ $employee?->position?->name ?? '-' }}</td>
        </tr>
    </table>

    <table class="section-table">
        <tr>
            <th colspan="3" class="section-header">Periode Cuti</th>
        </tr>
        <tr>
            <td class="label-cell">Diajukan Tanggal</td>
            <td class="colon-cell">:</td>
            <td class="value-cell">{{ $submittedDateLabel }}</td>
        </tr>
        <tr>
            <td class="label-cell">Tanggal Cuti</td>
            <td class="colon-cell">:</td>
            <td class="value-cell">{{ $startDateLabel }} &nbsp;&nbsp; s/d &nbsp;&nbsp; {{ $endDateLabel }}</td>
        </tr>
        <tr>
            <td class="label-cell">Lama Cuti</td>
            <td class="colon-cell">:</td>
            <td class="value-cell">{{ $totalDaysLabel }} Hari</td>
        </tr>
        <tr>
            <td class="label-cell">Tanggal Masuk Kembali</td>
            <td class="colon-cell">:</td>
            <td class="value-cell">{{ $returnDateLabel }}</td>
        </tr>
    </table>

    <table class="section-table">
        <tr>
            <th class="section-header">Keterangan / Alasan Cuti</th>
        </tr>
        <tr>
            <td class="reason-box">
                <div class="reason-type">Jenis Cuti: {{ $leaveTypeLabel }}</div>
                <div>{{ $leave->reason ?: '-' }}</div>
            </td>
        </tr>
    </table>

    @if ($withBackup)
        <table class="section-table">
            <tr>
                <th colspan="3" class="section-header">Pemberian Tugas Sementara (Backup)</th>
            </tr>
            <tr>
                <td class="label-cell">Nama Pengganti (Backup)</td>
                <td class="colon-cell">:</td>
                <td class="value-cell">
                    @if ($backupName)
                        {{ $backupName }}
                    @else
                        <div class="fill-line"></div>
                    @endif
                </td>
            </tr>
            <tr>
                <td class="label-cell">Jabatan</td>
                <td class="colon-cell">:</td>
                <td class="value-cell">
                    @if ($backupPosition)
                        {{ $backupPosition }}
                    @else
                        <div class="fill-line"></div>
                    @endif
                </td>
            </tr>
            <tr>
                <td class="label-cell">Tugas / Tanggung Jawab</td>
                <td class="colon-cell">:</td>
                <td class="value-cell backup-tasks-cell">
                    @if ($backupTasks)
                        {{ $backupTasks }}
                    @else
                        <div class="fill-line"></div>
                        <div class="fill-line"></div>
                    @endif
                </td>
            </tr>
        </table>
    @endif

    <table class="sign-table {{ $withBackup ? 'three-cols' : '' }}">
        <tr>
            <th style="width: {{ $withBackup ? '33.33%' : '50%' }};">Diajukan Oleh :</th>
            @if ($withBackup)
                <th style="width: 33.33%;">Penerima Tugas (Backup) :</th>
            @endif
            <th style="width: {{ $withBackup ? '33.33%' : '50%' }};">Disetujui Oleh :</th>
        </tr>
        <tr>
            <td>
                <div class="sign-name">{{ $employee?->full_name ?? '' }}</div>
                <div class="sign-date">Karyawan</div>
            </td>
            @if ($withBackup)
                <td>
                    @if ($backupName)
                        <div class="sign-name">{{ $backupName }}</div>
                    @else
                        <div style="margin-bottom: 4px;">( ................................ )</div>
                    @endif
                    <div class="sign-date">Pengganti Sementara</div>
                </td>
            @endif
            <td>
                @if ($approverName)
                    <div class="sign-name">{{ $approverName }}</div>
                    <div class="sign-date">
                        {{ $leave->status === 'approved' ? 'Disetujui' : 'Atasan / HRD' }}
                        @if ($approvedAtLabel)
                            ({{ $approvedAtLabel }})
                        @endif
                    </div>
                @else
                    <div style="margin-bottom: 4px;">( ................................ )</div>
                    <div class="sign-date">Atasan / Manajer</div>
                @endif
            </td>
        </tr>
    </table>

    <div class="hrd-note">
        <p class="hrd-note-title">*Diisi oleh HRD :</p>
        <table class="hrd-table">
            <tr>
                <td class="hrd-label">Sisa Cuti Sebelum Pengajuan</td>
                <td class="hrd-colon">:</td>
                <td class="hrd-val">{{ $balance['before'] ?? '' }}</td>
                <td class="hrd-unit">Hari</td>
            </tr>
            <tr>
                <td class="hrd-label">Cuti Diambil</td>
                <td class="hrd-colon">:</td>
                <td class="hrd-val">{{ $balance['taken'] }}</td>
                <td class="hrd-unit">Hari</td>
            </tr>
            <tr>
                <td class="hrd-label">Sisa Cuti Saat Ini</td>
                <td class="hrd-colon">:</td>
                <td class="hrd-val">{{ $balance['after'] ?? '' }}</td>
                <td class="hrd-unit">Hari</td>
            </tr>
        </table>
        @if ($balance['has_balance'] && $leave->status !== 'approved')
            <p class="status-note">
                Catatan: Perhitungan sisa cuti bersifat estimasi sampai pengajuan disetujui.
            </p>
        @endif
    </div>
</body>
</html>
