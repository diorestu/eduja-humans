import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Eye, Search, Trash2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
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
import { SimplePagination } from '@/components/ui/simple-pagination';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { formatDeviceDateTime } from '@/lib/utils';
import type { BreadcrumbItem } from '@/types';

type ErrorLogItem = {
    id: number;
    level: 'warning' | 'error' | 'critical' | string;
    source: string | null;
    exception_class: string | null;
    message: string;
    file: string | null;
    line: number | null;
    url: string | null;
    http_method: string | null;
    status_code: number | null;
    ip_address: string | null;
    user_agent: string | null;
    context: Record<string, unknown>;
    stack_trace: string | null;
    created_at: string | null;
    user: null | {
        id: number;
        name: string;
        email: string;
    };
    owner: null | {
        id: number;
        name: string;
        email: string;
        company_name: string | null;
    };
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PageProps = {
    filters: {
        search: string;
        level: string;
        source: string;
        date_from: string;
        date_to: string;
    };
    logs: {
        data: ErrorLogItem[];
        links: PaginationLink[];
    };
    sources: string[];
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Log Audit', href: '/admin/log-audit' },
];

function levelVariant(
    level: string,
): 'destructive' | 'secondary' | 'outline' {
    if (level === 'critical' || level === 'error') {
        return 'destructive';
    }
    if (level === 'warning') {
        return 'secondary';
    }
    return 'outline';
}

function shortExceptionName(fullClass: string | null): string {
    if (!fullClass) {
        return '-';
    }
    const parts = fullClass.split('\\');
    return parts[parts.length - 1] ?? fullClass;
}

export default function ErrorAuditLogsPage() {
    const { filters, logs, sources } = usePage<PageProps>().props;
    const [selectedLog, setSelectedLog] = useState<ErrorLogItem | null>(null);

    const filterForm = useForm({
        search: filters.search,
        level: filters.level,
        source: filters.source,
        date_from: filters.date_from,
        date_to: filters.date_to,
    });

    const handleFilterSubmit = (event: FormEvent) => {
        event.preventDefault();
        router.get(
            '/admin/log-audit',
            {
                search: filterForm.data.search,
                level: filterForm.data.level,
                source: filterForm.data.source,
                date_from: filterForm.data.date_from,
                date_to: filterForm.data.date_to,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleReset = () => {
        filterForm.setData({
            search: '',
            level: 'all',
            source: '',
            date_from: '',
            date_to: '',
        });
        router.get('/admin/log-audit', {}, { preserveScroll: true });
    };

    const handleDelete = (log: ErrorLogItem) => {
        if (!window.confirm('Hapus riwayat error ini dari database?')) {
            return;
        }
        router.delete(`/admin/log-audit/${log.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                if (selectedLog?.id === log.id) {
                    setSelectedLog(null);
                }
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Log Audit" />

            <div className="space-y-6 p-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Filter Log Audit Error</CardTitle>
                        <CardDescription>
                            Riwayat setiap error sistem yang tersimpan di
                            database. Halaman ini hanya dapat diakses oleh
                            superadmin.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={handleFilterSubmit}
                            className="grid gap-3 md:grid-cols-6"
                        >
                            <div className="md:col-span-2">
                                <Label htmlFor="log-search">Cari</Label>
                                <div className="relative mt-1">
                                    <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="log-search"
                                        value={filterForm.data.search}
                                        onChange={(event) =>
                                            filterForm.setData(
                                                'search',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Pesan error, URL, file, atau user..."
                                        className="pl-9"
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="log-level">Level</Label>
                                <select
                                    id="log-level"
                                    value={filterForm.data.level}
                                    onChange={(event) =>
                                        filterForm.setData(
                                            'level',
                                            event.target.value,
                                        )
                                    }
                                    className="mt-1 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    <option value="all">Semua</option>
                                    <option value="critical">Critical</option>
                                    <option value="error">Error</option>
                                    <option value="warning">Warning</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="log-source">Sumber</Label>
                                <select
                                    id="log-source"
                                    value={filterForm.data.source}
                                    onChange={(event) =>
                                        filterForm.setData(
                                            'source',
                                            event.target.value,
                                        )
                                    }
                                    className="mt-1 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    <option value="">Semua</option>
                                    {sources.map((src) => (
                                        <option key={src} value={src}>
                                            {src}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="log-date-from">Dari</Label>
                                <Input
                                    id="log-date-from"
                                    type="date"
                                    className="mt-1"
                                    value={filterForm.data.date_from}
                                    onChange={(event) =>
                                        filterForm.setData(
                                            'date_from',
                                            event.target.value,
                                        )
                                    }
                                />
                            </div>

                            <div>
                                <Label htmlFor="log-date-to">Sampai</Label>
                                <Input
                                    id="log-date-to"
                                    type="date"
                                    className="mt-1"
                                    value={filterForm.data.date_to}
                                    onChange={(event) =>
                                        filterForm.setData(
                                            'date_to',
                                            event.target.value,
                                        )
                                    }
                                />
                            </div>

                            <div className="flex items-end gap-2 md:col-span-6">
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

                <Card>
                    <CardHeader>
                        <CardTitle>Riwayat Error Sistem</CardTitle>
                        <CardDescription>
                            Klik ikon mata untuk melihat detail pesan, context,
                            dan stack trace.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Waktu</TableHead>
                                        <TableHead>Level</TableHead>
                                        <TableHead>Sumber</TableHead>
                                        <TableHead>Exception</TableHead>
                                        <TableHead>Pesan Error</TableHead>
                                        <TableHead>Pengguna</TableHead>
                                        <TableHead className="text-right">
                                            Aksi
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {logs.data.length === 0 ? (
                                        <TableRow>
                                            <TableCell
                                                colSpan={7}
                                                className="py-10 text-center text-muted-foreground"
                                            >
                                                Belum ada riwayat error yang
                                                cocok dengan filter.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        logs.data.map((log) => (
                                            <TableRow key={log.id}>
                                                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                                                    {log.created_at
                                                        ? formatDeviceDateTime(
                                                              log.created_at,
                                                          )
                                                        : '-'}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={levelVariant(
                                                            log.level,
                                                        )}
                                                    >
                                                        {log.level}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-xs">
                                                    {log.source ?? '-'}
                                                </TableCell>
                                                <TableCell
                                                    className="max-w-[180px] truncate text-xs font-medium"
                                                    title={
                                                        log.exception_class ??
                                                        ''
                                                    }
                                                >
                                                    {shortExceptionName(
                                                        log.exception_class,
                                                    )}
                                                </TableCell>
                                                <TableCell className="max-w-[360px] truncate text-sm">
                                                    {log.message}
                                                </TableCell>
                                                <TableCell className="text-xs">
                                                    {log.user ? (
                                                        <div>
                                                            <p className="font-medium">
                                                                {log.user.name}
                                                            </p>
                                                            <p className="text-muted-foreground">
                                                                {
                                                                    log.owner
                                                                        ?.company_name ??
                                                                    log.user
                                                                        .email
                                                                }
                                                            </p>
                                                        </div>
                                                    ) : (
                                                        <span className="text-muted-foreground">
                                                            Guest / System
                                                        </span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-right whitespace-nowrap">
                                                    <div className="inline-flex items-center gap-1">
                                                        <Button
                                                            type="button"
                                                            size="icon"
                                                            variant="ghost"
                                                            aria-label="Lihat detail error"
                                                            onClick={() =>
                                                                setSelectedLog(
                                                                    log,
                                                                )
                                                            }
                                                        >
                                                            <Eye className="size-4" />
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            size="icon"
                                                            variant="ghost"
                                                            aria-label="Hapus log error"
                                                            className="text-destructive hover:text-destructive"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    log,
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>

                        <div className="mt-4">
                            <SimplePagination links={logs.links} />
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Dialog
                open={selectedLog !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedLog(null);
                    }
                }}
            >
                <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto">
                    {selectedLog ? (
                        <>
                            <DialogHeader>
                                <DialogTitle className="flex flex-wrap items-center gap-2">
                                    <Badge
                                        variant={levelVariant(
                                            selectedLog.level,
                                        )}
                                    >
                                        {selectedLog.level}
                                    </Badge>
                                    <span>
                                        {selectedLog.exception_class ??
                                            'Error'}
                                    </span>
                                </DialogTitle>
                                <DialogDescription>
                                    {selectedLog.created_at
                                        ? formatDeviceDateTime(
                                              selectedLog.created_at,
                                          )
                                        : '-'}
                                    {selectedLog.source
                                        ? ` · Sumber: ${selectedLog.source}`
                                        : ''}
                                    {selectedLog.status_code
                                        ? ` · HTTP ${selectedLog.status_code}`
                                        : ''}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-4 text-sm">
                                <div>
                                    <p className="text-xs font-semibold text-muted-foreground uppercase">
                                        Pesan
                                    </p>
                                    <p className="mt-1 rounded-md border bg-muted/40 p-3 break-words">
                                        {selectedLog.message}
                                    </p>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase">
                                            Request
                                        </p>
                                        <p className="mt-1 break-all">
                                            {selectedLog.http_method ?? '-'}{' '}
                                            {selectedLog.url ?? '-'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase">
                                            Lokasi File
                                        </p>
                                        <p className="mt-1 break-all">
                                            {selectedLog.file ?? '-'}
                                            {selectedLog.line !== null
                                                ? `:${selectedLog.line}`
                                                : ''}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase">
                                            Pengguna
                                        </p>
                                        <p className="mt-1">
                                            {selectedLog.user
                                                ? `${selectedLog.user.name} (${selectedLog.user.email})`
                                                : 'Guest / System'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase">
                                            IP Address
                                        </p>
                                        <p className="mt-1">
                                            {selectedLog.ip_address ?? '-'}
                                        </p>
                                    </div>
                                </div>

                                {Object.keys(selectedLog.context).length >
                                    0 && (
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase">
                                            Context
                                        </p>
                                        <pre className="mt-1 max-h-48 overflow-auto rounded-md border bg-muted/40 p-3 text-xs">
                                            {JSON.stringify(
                                                selectedLog.context,
                                                null,
                                                2,
                                            )}
                                        </pre>
                                    </div>
                                )}

                                {selectedLog.stack_trace ? (
                                    <div>
                                        <p className="text-xs font-semibold text-muted-foreground uppercase">
                                            Stack Trace
                                        </p>
                                        <pre className="mt-1 max-h-72 overflow-auto rounded-md border bg-muted/40 p-3 text-xs">
                                            {selectedLog.stack_trace}
                                        </pre>
                                    </div>
                                ) : null}
                            </div>
                        </>
                    ) : null}
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
