import { ClipboardList, Clock, LoaderCircle, Plus, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
    localDateString,
    notifyPortal,
    requestApi,
    translatePortalError,
} from './lib';
import type { PortalLinkMap } from './lib';
import { PortalShell } from './shell';

type PortalSummary = {
    links: PortalLinkMap;
};

type ActivityNote = {
    id: number;
    employee_id: number;
    activity_date: string | null;
    title: string;
    description: string;
    start_time: string | null;
    end_time: string | null;
    created_at: string | null;
};

type ActivityNotesPayload = {
    date: string;
    items: ActivityNote[];
};

type Props = {
    pageTitle?: string;
};

const fallbackLinks: PortalLinkMap = {
    attendance: '/portal/attendance',
    leaves: '/portal/leaves',
    overtimes: '/portal/overtimes',
    payroll: '/portal/payroll',
    activity: '/portal/activity',
    client_visits: '/portal/activity/client-visits',
    performance_activity: '/portal/activity/performance',
    reprimands: '/portal/reprimands',
    profile: '/portal/profile',
};

export default function PortalActivityNotesPage({ pageTitle }: Props) {
    const [portal, setPortal] = useState<PortalSummary | null>(null);
    const [selectedDate, setSelectedDate] = useState<string>(() =>
        localDateString(),
    );
    const [items, setItems] = useState<ActivityNote[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');

    useEffect(() => {
        let cancelled = false;
        const loadContext = async () => {
            try {
                const response = await requestApi<PortalSummary>(
                    '/portal/api/summary?view=context',
                );
                if (!cancelled) {
                    setPortal(response.data);
                }
            } catch {
                // fallbackLinks tetap digunakan
            }
        };
        void loadContext();
        return () => {
            cancelled = true;
        };
    }, []);

    const loadNotes = useCallback(async (date: string) => {
        setIsLoading(true);
        try {
            const response = await requestApi<ActivityNotesPayload>(
                `/portal/api/activity-notes?date=${encodeURIComponent(date)}`,
            );
            setItems(response.data.items ?? []);
        } catch (error) {
            notifyPortal(
                'error',
                error instanceof Error
                    ? translatePortalError(
                          error.message,
                          'Catatan aktivitas gagal dimuat.',
                      )
                    : 'Catatan aktivitas gagal dimuat.',
            );
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadNotes(selectedDate);
    }, [loadNotes, selectedDate]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!title.trim() || !description.trim()) {
            notifyPortal(
                'error',
                'Judul dan uraian aktivitas wajib diisi.',
            );
            return;
        }
        if (startTime && endTime && endTime < startTime) {
            notifyPortal(
                'error',
                'Jam selesai tidak boleh lebih awal dari jam mulai.',
            );
            return;
        }

        setIsSubmitting(true);
        try {
            await requestApi<ActivityNote>('/portal/api/activity-notes', 'POST', {
                activity_date: selectedDate,
                title: title.trim(),
                description: description.trim(),
                start_time: startTime || null,
                end_time: endTime || null,
            });
            setTitle('');
            setDescription('');
            setStartTime('');
            setEndTime('');
            notifyPortal('success', 'Catatan aktivitas berhasil disimpan.');
            await loadNotes(selectedDate);
        } catch (error) {
            notifyPortal(
                'error',
                error instanceof Error
                    ? translatePortalError(
                          error.message,
                          'Gagal menyimpan catatan aktivitas.',
                      )
                    : 'Gagal menyimpan catatan aktivitas.',
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Hapus catatan aktivitas ini?')) {
            return;
        }
        setDeletingId(id);
        try {
            await requestApi(`/portal/api/activity-notes/${id}`, 'DELETE');
            setItems((current) => current.filter((item) => item.id !== id));
            notifyPortal('success', 'Catatan aktivitas dihapus.');
        } catch (error) {
            notifyPortal(
                'error',
                error instanceof Error
                    ? translatePortalError(
                          error.message,
                          'Gagal menghapus catatan aktivitas.',
                      )
                    : 'Gagal menghapus catatan aktivitas.',
            );
        } finally {
            setDeletingId(null);
        }
    };

    const links = portal?.links ?? fallbackLinks;

    return (
        <PortalShell
            title={pageTitle ?? 'Catatan Aktivitas'}
            eyebrow="Aktivitas Harian"
            description="Catat pekerjaan harian dan pantau riwayat aktivitas Anda berdasarkan tanggal."
            active="activity"
            links={links}
        >
            <div className="min-w-0 space-y-5">
                {/* Input Form */}
                <section
                    aria-labelledby="activity-note-form-title"
                    className="rounded-[var(--portal-radius-surface)] border border-[var(--portal-color-rule)] bg-[var(--portal-color-surface)] p-4.5 shadow-[var(--portal-shadow-raised)]"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex min-w-0 items-center gap-2.5">
                            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--portal-color-accent-soft)] text-[var(--portal-color-accent-strong)]">
                                <Plus className="size-4.5" aria-hidden="true" />
                            </span>
                            <h2
                                id="activity-note-form-title"
                                className="truncate text-sm font-bold text-[var(--portal-color-ink)]"
                            >
                                Tambah Catatan Aktivitas
                            </h2>
                        </div>
                        <input
                            type="date"
                            aria-label="Tanggal aktivitas"
                            value={selectedDate}
                            onChange={(event) =>
                                setSelectedDate(event.target.value)
                            }
                            className="portal-focus-ring min-w-0 max-w-full rounded-lg border border-[var(--portal-color-rule)] bg-[var(--portal-color-paper)] px-2.5 py-1.5 text-xs font-medium text-[var(--portal-color-ink)]"
                        />
                    </div>

                    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                        <div>
                            <label
                                htmlFor="activity_title"
                                className="mb-1 block text-xs font-semibold text-[var(--portal-color-ink-soft)]"
                            >
                                Judul Aktivitas
                            </label>
                            <input
                                id="activity_title"
                                type="text"
                                required
                                value={title}
                                onChange={(event) =>
                                    setTitle(event.target.value)
                                }
                                placeholder="Contoh: Rekonsiliasi laporan mingguan"
                                className="portal-focus-ring w-full rounded-xl border border-[var(--portal-color-rule)] bg-[var(--portal-color-paper)] px-3.5 py-2.5 text-sm text-[var(--portal-color-ink)] placeholder:text-[var(--portal-color-muted)]"
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="min-w-0">
                                <label
                                    htmlFor="activity_start_time"
                                    className="mb-1 block text-xs font-semibold text-[var(--portal-color-ink-soft)]"
                                >
                                    Jam Mulai (opsional)
                                </label>
                                <input
                                    id="activity_start_time"
                                    type="time"
                                    value={startTime}
                                    onChange={(event) =>
                                        setStartTime(event.target.value)
                                    }
                                    className="portal-focus-ring box-border block min-h-11 w-full min-w-0 max-w-full rounded-xl border border-[var(--portal-color-rule)] bg-[var(--portal-color-paper)] px-3 py-2 text-sm text-[var(--portal-color-ink)]"
                                />
                            </div>
                            <div className="min-w-0">
                                <label
                                    htmlFor="activity_end_time"
                                    className="mb-1 block text-xs font-semibold text-[var(--portal-color-ink-soft)]"
                                >
                                    Jam Selesai (opsional)
                                </label>
                                <input
                                    id="activity_end_time"
                                    type="time"
                                    value={endTime}
                                    onChange={(event) =>
                                        setEndTime(event.target.value)
                                    }
                                    className="portal-focus-ring box-border block min-h-11 w-full min-w-0 max-w-full rounded-xl border border-[var(--portal-color-rule)] bg-[var(--portal-color-paper)] px-3 py-2 text-sm text-[var(--portal-color-ink)]"
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="activity_description"
                                className="mb-1 block text-xs font-semibold text-[var(--portal-color-ink-soft)]"
                            >
                                Uraian / Catatan Pekerjaan
                            </label>
                            <textarea
                                id="activity_description"
                                rows={3}
                                required
                                value={description}
                                onChange={(event) =>
                                    setDescription(event.target.value)
                                }
                                placeholder="Tuliskan detail pekerjaan yang telah dikerjakan..."
                                className="portal-focus-ring w-full rounded-xl border border-[var(--portal-color-rule)] bg-[var(--portal-color-paper)] px-3.5 py-2.5 text-sm text-[var(--portal-color-ink)] placeholder:text-[var(--portal-color-muted)]"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="portal-primary-bg portal-pressable portal-focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <LoaderCircle
                                        className="size-4 animate-spin"
                                        aria-hidden="true"
                                    />
                                    <span>Menyimpan...</span>
                                </>
                            ) : (
                                <>
                                    <Plus
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                    <span>Simpan Catatan</span>
                                </>
                            )}
                        </button>
                    </form>
                </section>

                {/* List of Activity Notes */}
                <section aria-labelledby="activity-note-list-title">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                        <h2
                            id="activity-note-list-title"
                            className="text-xs font-semibold tracking-wider text-[var(--portal-color-muted)] uppercase"
                        >
                            Riwayat Tanggal {selectedDate}
                        </h2>
                        <span className="text-xs font-medium text-[var(--portal-color-muted)]">
                            {items.length} catatan
                        </span>
                    </div>

                    {isLoading ? (
                        <div className="flex items-center justify-center gap-2 rounded-[var(--portal-radius-surface)] border border-[var(--portal-color-rule)] bg-[var(--portal-color-surface)] p-8 text-sm text-[var(--portal-color-muted)]">
                            <LoaderCircle
                                className="size-4 animate-spin"
                                aria-hidden="true"
                            />
                            <span>Memuat catatan aktivitas...</span>
                        </div>
                    ) : items.length === 0 ? (
                        <div className="rounded-[var(--portal-radius-surface)] border border-dashed border-[var(--portal-color-rule)] bg-[var(--portal-color-surface)] p-8 text-center">
                            <ClipboardList
                                className="mx-auto size-7 text-[var(--portal-color-muted)]"
                                aria-hidden="true"
                            />
                            <p className="mt-2.5 text-sm font-semibold text-[var(--portal-color-ink)]">
                                Belum ada catatan aktivitas
                            </p>
                            <p className="mt-1 text-xs text-[var(--portal-color-muted)]">
                                Tambahkan aktivitas pekerjaan Anda pada form di
                                atas.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {items.map((item) => (
                                <article
                                    key={item.id}
                                    className="rounded-[var(--portal-radius-surface)] border border-[var(--portal-color-rule)] bg-[var(--portal-color-surface)] p-4 shadow-[var(--portal-shadow-raised)]"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-sm font-bold text-[var(--portal-color-ink)]">
                                                {item.title}
                                            </h3>
                                            {item.start_time ||
                                            item.end_time ? (
                                                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--portal-color-accent-strong)]">
                                                    <Clock
                                                        className="size-3.5"
                                                        aria-hidden="true"
                                                    />
                                                    <span>
                                                        {item.start_time ?? '--:--'}{' '}
                                                        -{' '}
                                                        {item.end_time ?? '--:--'}
                                                    </span>
                                                </p>
                                            ) : null}
                                            <p className="mt-2 text-xs leading-relaxed whitespace-pre-line text-[var(--portal-color-ink-soft)]">
                                                {item.description}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            disabled={deletingId === item.id}
                                            onClick={() =>
                                                void handleDelete(item.id)
                                            }
                                            aria-label="Hapus catatan aktivitas"
                                            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-[var(--portal-color-muted)] transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                                        >
                                            {deletingId === item.id ? (
                                                <LoaderCircle
                                                    className="size-4 animate-spin"
                                                    aria-hidden="true"
                                                />
                                            ) : (
                                                <Trash2
                                                    className="size-4"
                                                    aria-hidden="true"
                                                />
                                            )}
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </PortalShell>
    );
}
