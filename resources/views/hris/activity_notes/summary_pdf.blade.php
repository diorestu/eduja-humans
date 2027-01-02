<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Summary Catatan Aktivitas Karyawan</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 15mm 14mm 16mm 14mm;
        }

        body {
            font-family: DejaVu Sans, Arial, sans-serif;
            font-size: 9pt;
            color: #1d1d1f;
            margin: 0;
            padding: 0;
            line-height: 1.45;
        }

        .header {
            border-bottom: 2px solid #5e17eb;
            padding-bottom: 10px;
            margin-bottom: 14px;
        }

        .company {
            font-size: 13pt;
            font-weight: bold;
            color: #1d1d1f;
            margin: 0 0 2px 0;
        }

        .subtitle {
            font-size: 9.5pt;
            color: #515154;
            margin: 0;
        }

        .meta {
            font-size: 8pt;
            color: #6e6e73;
            margin-top: 3px;
        }

        .kpi-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 16px;
        }

        .kpi-table td {
            border: 1px solid #d2d2d7;
            background: #f5f5f7;
            padding: 8px 10px;
            width: 33.33%;
        }

        .kpi-label {
            font-size: 7.5pt;
            color: #6e6e73;
            text-transform: uppercase;
            margin: 0;
        }

        .kpi-value {
            font-size: 12pt;
            font-weight: bold;
            color: #1d1d1f;
            margin: 2px 0 0 0;
        }

        .employee-block {
            margin-bottom: 16px;
            page-break-inside: avoid;
        }

        .employee-header {
            background: #1d1d1f;
            color: #ffffff;
            padding: 6px 10px;
            font-size: 9.5pt;
            font-weight: bold;
        }

        .employee-sub {
            font-size: 8pt;
            font-weight: normal;
            color: #d2d2d7;
        }

        .notes-table {
            width: 100%;
            border-collapse: collapse;
        }

        .notes-table th {
            background: #f5f5f7;
            border: 1px solid #d2d2d7;
            padding: 5px 8px;
            font-size: 8pt;
            text-align: left;
            color: #515154;
        }

        .notes-table td {
            border: 1px solid #e5e5ea;
            padding: 6px 8px;
            vertical-align: top;
            font-size: 8.5pt;
        }

        .col-date {
            width: 18%;
            white-space: nowrap;
        }

        .col-time {
            width: 14%;
            white-space: nowrap;
            color: #5e17eb;
            font-weight: bold;
        }

        .col-title {
            width: 24%;
            font-weight: bold;
        }

        .col-desc {
            width: 44%;
            white-space: pre-line;
        }

        .empty {
            border: 1px dashed #d2d2d7;
            padding: 20px;
            text-align: center;
            color: #6e6e73;
        }

        .footer {
            margin-top: 14px;
            font-size: 7.5pt;
            color: #6e6e73;
            text-align: right;
        }
    </style>
</head>
<body>
    <div class="header">
        <p class="company">{{ $companyName }}</p>
        <p class="subtitle">Summary Catatan Aktivitas Karyawan</p>
        <p class="meta">Periode: {{ $periodLabel }} &nbsp;|&nbsp; Dicetak: {{ $generatedAtLabel }}</p>
    </div>

    <table class="kpi-table">
        <tr>
            <td>
                <p class="kpi-label">Total Karyawan</p>
                <p class="kpi-value">{{ $totalEmployees }}</p>
            </td>
            <td>
                <p class="kpi-label">Total Catatan</p>
                <p class="kpi-value">{{ $totalNotes }}</p>
            </td>
            <td>
                <p class="kpi-label">Periode</p>
                <p class="kpi-value" style="font-size: 9pt;">{{ $periodLabel }}</p>
            </td>
        </tr>
    </table>

    @if (empty($groups))
        <div class="empty">
            Tidak ada catatan aktivitas karyawan pada periode ini.
        </div>
    @else
        @foreach ($groups as $group)
            <div class="employee-block">
                <div class="employee-header">
                    {{ $group['employee_code'] }} - {{ $group['employee_name'] }}
                    <span class="employee-sub">
                        ({{ $group['division_name'] }} / {{ $group['position_name'] }} &middot; {{ $group['notes_count'] }} catatan, {{ $group['active_days_count'] }} hari aktif)
                    </span>
                </div>
                <table class="notes-table">
                    <thead>
                        <tr>
                            <th class="col-date">Tanggal</th>
                            <th class="col-time">Waktu</th>
                            <th class="col-title">Judul Aktivitas</th>
                            <th class="col-desc">Uraian Pekerjaan</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($group['timeline'] as $item)
                            <tr>
                                <td class="col-date">{{ $item['date_label'] }}</td>
                                <td class="col-time">
                                    @if ($item['start_time'] || $item['end_time'])
                                        {{ $item['start_time'] ?? '--:--' }} - {{ $item['end_time'] ?? '--:--' }}
                                    @else
                                        -
                                    @endif
                                </td>
                                <td class="col-title">{{ $item['title'] }}</td>
                                <td class="col-desc">{{ $item['description'] }}</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        @endforeach
    @endif

    <div class="footer">
        Dokumen ringkasan aktivitas diterbitkan secara elektronik oleh {{ $companyName }}.
    </div>
</body>
</html>
