import { Link } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

type LandingFooterProps = {
    hasUser?: boolean;
    trialHref?: string;
};

export function LandingFooter({
    hasUser = false,
    trialHref,
}: LandingFooterProps) {
    const defaultTrialHref = hasUser ? dashboard().url : register().url;
    const resolvedTrialHref = trialHref ?? defaultTrialHref;
    const trialLabel = hasUser ? 'Buka Dashboard' : 'Mulai Trial 14 Hari';

    return (
        <footer className="border-t border-[var(--landing-color-rule)] bg-[var(--landing-color-surface-soft)] px-5 py-12 text-[var(--landing-color-ink)] sm:px-8 sm:py-16">
            <div className="mx-auto max-w-6xl">
                <p className="max-w-2xl text-xs leading-5 text-[var(--landing-color-muted)]">
                    Harga yang ditampilkan belum termasuk PPN. Tagihan dihitung
                    berdasarkan jumlah karyawan aktif setiap bulan. Free Trial
                    14 Hari tidak memerlukan kartu kredit.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-[var(--landing-color-rule)] pt-8 sm:grid-cols-3">
                    <div className="min-w-0">
                        <p className="text-xs font-semibold text-[var(--landing-color-ink)]">
                            Produk
                        </p>
                        <div className="mt-3 grid gap-2.5 text-xs text-[var(--landing-color-ink-soft)]">
                            <Link
                                href="/#product"
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                Ringkasan
                            </Link>
                            <Link
                                href="/features"
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                Fitur Lengkap
                            </Link>
                            <Link
                                href="/software-hris"
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                Software HRIS
                            </Link>
                            <Link
                                href="/#pricing"
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                Harga
                            </Link>
                        </div>
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs font-semibold text-[var(--landing-color-ink)]">
                            Jelajahi
                        </p>
                        <div className="mt-3 grid gap-2.5 text-xs text-[var(--landing-color-ink-soft)]">
                            <Link
                                href="/#solutions"
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                Solusi Industri
                            </Link>
                            <Link
                                href="/berita"
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                Berita &amp; Panduan
                            </Link>
                            <Link
                                href="/careers"
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                Karier
                            </Link>
                        </div>
                    </div>

                    <div className="col-span-2 min-w-0 sm:col-span-1">
                        <p className="text-xs font-semibold text-[var(--landing-color-ink)]">
                            Akun
                        </p>
                        <div className="mt-3 grid gap-2.5 text-xs text-[var(--landing-color-ink-soft)]">
                            <Link
                                href={resolvedTrialHref}
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                {trialLabel}
                            </Link>
                            <Link
                                href="/contact"
                                className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                            >
                                Kontak Kami
                            </Link>
                            {!hasUser ? (
                                <Link
                                    href={login().url}
                                    className="whitespace-nowrap transition-colors hover:text-[var(--landing-color-ink)] hover:underline"
                                >
                                    Masuk
                                </Link>
                            ) : null}
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col gap-5 border-t border-[var(--landing-color-rule)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-4">
                        <Link
                            href="/"
                            aria-label="Eduja, halaman utama"
                            className="inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                        >
                            <img
                                src="/logo.png?v=2"
                                width={24}
                                height={24}
                                className="size-6 rounded-[6px] object-cover"
                                alt="Eduja"
                            />
                            <span className="text-xs font-semibold text-[var(--landing-color-ink)]">
                                Eduja Corporate
                            </span>
                        </Link>
                        <span
                            className="h-4 w-px bg-[var(--landing-color-rule)]"
                            aria-hidden="true"
                        />
                        <img
                            src="/images/logo-pse.webp"
                            alt="Penyelenggara Sistem Elektronik (PSE) Terdaftar di Kominfo"
                            width={100}
                            height={46}
                            className="h-6 w-auto object-contain"
                            loading="lazy"
                        />
                    </div>

                    <p className="text-xs text-[var(--landing-color-muted)]">
                        © {new Date().getFullYear()} Eduja Corporate. Your
                        Corporate Management Partner.
                    </p>
                </div>
            </div>
        </footer>
    );
}
