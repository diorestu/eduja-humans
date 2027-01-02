import { Head, router, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    ClipboardList,
    Clock,
    Download,
    History,
    Search,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type TimelineNote = {
    id: number;
    activity_date: string | null;
    date_label: string;
    title: string;
    description: string;
    start_time: string | null;
    end_time: string | null;
    created_at: string | null;
};

type EmployeeActivityRow = {
    employee_id: number;
    employee_code: string;
    employee_name: string;
    division_name: string;
    position_name: string;
    notes_count: number;
    active_days_count: number;
    latest_date: string | null;
    latest_date_label: string;
    latest_title: string;
    timeline: TimelineNote[];
};

type OptionItem = {
    id: number;
    label?: string;
    name?: string;
};

type PageProps = {
    filters: {
        start_date: string;
        end_date: string;
        employee_id: string;
        division_id: string;
        search: string;
    };
    rows: EmployeeActivityRow[];
    employees: OptionItem[];
    divisions: OptionItem[];
    summary: {
        total_employees: number;
        total_notes: number;
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Catatan Aktivitas', href: '/hris/activity-notes' },
];

export default function ActivityNotesAdminPage() {
    const { filters, rows, employees, divisions, summary } =
        usePage<PageProps>().props;

    const [startDate, setStartDate] = useState(filters.start_date);
    const [endDate, setEndDate] = useState(filters.end_date);
    const [employeeId, setEmployeeId] = useState(filters.employee_id);
    const [divisionId, setDivisionId] = useState(filters.division_id);
    const [search, setSearch] = useState(filters.search);
    const [selectedRow, setSelectedRow] = useState<EmployeeActivityRow | null>(
        null,
    );

    const buildQuery = (overrides?: Record<string, string>) => {
        const params = new URLSearchParams();
        const merged = {
            start_date: startDate,
            end_date: endDate,
            employee_id: employeeId,
            division_id: divisionId,
            search,
            ...overrides,
        };
        Object.entries(merged).forEach(([key, value]) => {
            if (value !== '') {
                params.set(key, value);
            }
        });
        return params.toString();
    };

    const handleFilter = (event: FormEvent) => {
        event.preventDefault();
        router.get(
            `/hris/activity-notes?${buildQuery()}`,
            {},
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleReset = () => {
        router.get('/hris/activity-notes', {}, { preserveScroll: true });
    };

    const exportAllUrl = `/hris/activity-notes/export-pdf?${buildQuery()}`;

    const groupedTimeline = useMemo(() => {
        if (!selectedRow) {
            return [];
        }
        const map = new Map<string, { dateLabel: string; items: TimelineNote[] }>();
        selectedRow.timeline.forEach((item) => {
            const key = item.activity_date ?? item.date_label;
            const existing = map.get(key);
            if (existing) {
                existing.items.push(item);
            } else {
                map.set(key, { dateLabel: item.date_label, items: [item] });
            }
        });
        return Array.from(map.entries());
    }, [selectedRow]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Catatan Aktivitas" />

            <div className="space-y-6 p-4">
                {/* Summary KPIs */}
                <div className="grid gap-4 sm:grid-cols-3">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Karyawan Mencatat</CardDescription>
                            <CardTitle className="text-2xl font-bold">
                                {summary.total_employees}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Total Catatan</CardDescription>
                            <CardTitle className="text-2xl font-bold">
                                {summary.total_notes}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Periode Aktif</CardDescription>
                            <CardTitle className="text-base font-semibold">
                                {filters.start_date} s/d {filters.end_date}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                {/* Filter Card */}
                <Card>
                    <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <CardTitle>Filter Catatan Aktivitas</CardTitle>
                            <CardDescription>
                                Pantau riwayat pekerjaan harian karyawan dari
                                portal ESS dan unduh ringkasan dalam PDF.
                            </CardDescription>
                        </div>
                        <Button asChild size="sm" className="gap-2 self-start">
                            <a href={exportAllUrl}>
                                <Download className="size-4" />
                                <span>Export Summary PDF</span>
                            </a>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleFilter}
                            className="grid gap-3 md:grid-cols-5"
                        >
                            <div>
                                <Label htmlFor="act_start_date">Dari</Label>
                                <Input
                                    id="act_start_date"
                                    type="date"
                                    value={startDate}
                                    onChange={(e) =>
                                        setStartDate(e.target.value)
                                    }
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label htmlFor="act_end_date">Sampai</Label>
                                <Input
                                    id="act_end_date"
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="mt-1"
                                />
                            </div>
                            <div>
                                <Label htmlFor="act_division">Divisi</Label>
                                <select
                                    id="act_division"
                                    value={divisionId}
                                    onChange={(e) =>
                                        setDivisionId(e.target.value)
                                    }
                                    className="mt-1 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    <option value="">Semua Divisi</option>
                                    {divisions.map((div) => (
                                        <option key={div.id} value={div.id}>
                                            {div.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <Label htmlFor="act_employee">Karyawan</Label>
                                <select
                                    id="act_employee"
                                    value={employeeId}
                                    onChange={(e) =>
                                        setEmployeeId(e.target.value)
                                    }
                                    className="mt-1 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    <option value="">Semua Karyawan</option>
                                    {employees.map((emp) => (
                                        <option key={emp.id} value={emp.id}>
                                            {emp.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <Label htmlFor="act_search">Cari</Label>
                                <div className="relative mt-1">
                                    <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="act_search"
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        placeholder="Judul / uraian / nama..."
                                        className="pl-9"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-2 md:col-span-5">
                                <Button type="submit">Terapkan Filter</Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleReset}
                                >
                                    Reset
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* DataTable */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <ClipboardList className="size-4" />
                            <span>DataTable Catatan Aktivitas Karyawan</span>
                        </CardTitle>
                        <CardDescription>
                            Klik <strong>Timeline</strong> untuk melihat detail
                            kronologis aktivitas per karyawan, atau{' '}
                            <strong>PDF</strong> untuk mengunduh ringkasan
                            karyawan tersebut.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Karyawan</TableHead>
                                        <TableHead>Divisi / Jabatan</TableHead>
                                        <TableHead className="text-center">
                                            Jumlah Catatan
                                        </TableHead>
                                        <TableHead className="text-center">
                                            Hari Aktif
                                        </TableHead>
                                        <TableHead>Aktivitas Terakhir</TableHead>
                                        <TableHead className="text-right">
                                            Aksi
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {rows.length === 0 ? (
                                        <TableRow>
                                            <TableCell
                                                colSpan={6}
                                                className="py-10 text-center text-muted-foreground"
                                            >
                                                Belum ada catatan aktivitas pada
                                                periode dan filter yang dipilih.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        rows.map((row) => (
                                            <TableRow key={row.employee_id}>
                                                <TableCell>
                                                    <p className="font-medium">
                                                        {row.employee_name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {row.employee_code}
                                                    </p>
                                                </TableCell>
                                                <TableCell className="text-sm">
                                                    <p>{row.division_name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {row.position_name}
                                                    </p>
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    <Badge variant="secondary">
                                                        {row.notes_count} catatan
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-center text-sm">
                                                    {row.active_days_count} hari
                                                </TableCell>
                                                <TableCell className="max-w-[260px]">
                                                    <p className="truncate text-sm font-medium">
                                                        {row.latest_title}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {row.latest_date_label}
                                                    </p>
                                                </TableCell>
                                                <TableCell className="text-right whitespace-nowrap">
                                                    <div className="inline-flex items-center gap-2">
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="outline"
                                                            className="h-8 gap-1.5 text-xs"
                                                            onClick={() =>
                                                                setSelectedRow(
                                                                    row,
                                                                )
                                                            }
                                                        >
                                                            <History className="size-3.5" />
                                                            <span>Timeline</span>
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="ghost"
                                                            asChild
                                                            className="h-8 gap-1.5 text-xs"
                                                        >
                                                            <a
                                                                href={`/hris/activity-notes/export-pdf?${buildQuery({ employee_id: String(row.employee_id) })}`}
                                                            >
                                                                <Download className="size-3.5" />
                                                                <span>PDF</span>
                                                            </a>
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Timeline Detail Dialog */}
            <Dialog
                open={selectedRow !== null}
                onOpenChange={(open) => {
                    if (!open) setSelectedRow(null);
                }}
            >
                <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
                    {selectedRow ? (
                        <>
                            <DialogHeader>
                                <div className="flex flex-wrap items-start justify-between gap-3 pr-6">
                                    <div>
                                        <DialogTitle>
                                            Timeline Aktivitas —{' '}
                                            {selectedRow.employee_name}
                                        </DialogTitle>
                                        <DialogDescription>
                                            {selectedRow.employee_code} ·{' '}
                                            {selectedRow.division_name} /{' '}
                                            {selectedRow.position_name} ·{' '}
                                            {selectedRow.notes_count} catatan
                                        </DialogDescription>
                                    </div>
                                    <Button
                                        type="button"
                                        size="sm"
                                        asChild
                                        className="h-8 gap-1.5 text-xs"
                                    >
                                        <a
                                            href={`/hris/activity-notes/export-pdf?${buildQuery({ employee_id: String(selectedRow.employee_id) })}`}
                                        >
                                            <Download className="size-3.5" />
                                            <span>Unduh PDF</span>
                                        </a>
                                    </Button>
                                </div>
                            </DialogHeader>

                            <div className="mt-2 space-y-6">
                                {groupedTimeline.map(([dateKey, group]) => (
                                    <div key={dateKey} className="space-y-3">
                                        <div className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground">
                                            <CalendarDays className="size-3.5 text-primary" />
                                            <span>{group.dateLabel}</span>
                                        </div>

                                        <ol className="relative ml-3 space-y-4 border-l-2 border-border pl-5">
                                            {group.items.map((item) => (
                                                <li
                                                    key={item.id}
                                                    className="relative"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className="absolute top-1.5 -left-[27px] size-3 rounded-full border-2 border-background bg-primary"
                                                    />
                                                    <div className="rounded-lg border bg-card p-3.5 shadow-xs">
                                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                                            <h3 className="text-sm font-semibold text-foreground">
                                                                {item.title}
                                                            </h3>
                                                            {item.start_time ||
                                                            item.end_time ? (
                                                                <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                                                                    <Clock className="size-3" />
                                                                    {item.start_time ??
                                                                        '--:--'}{' '}
                                                                    -{' '}
                                                                    {item.end_time ??
                                                                        '--:--'}
                                                                </span>
                                                            ) : null}
                                                        </div>
                                                        <p className="mt-1.5 text-xs leading-relaxed whitespace-pre-line text-muted-foreground">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ol>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : null}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
