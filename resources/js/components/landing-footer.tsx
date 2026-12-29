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
        <footer className="bg-[#140a26] px-5 py-14 text-white sm:px-8 sm:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
                    <div className="min-w-0">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#c4b5fd] uppercase">
                            <span
                                className="size-1.5 rounded-full bg-[#c4b5fd]"
                                aria-hidden="true"
                            />
                            Eduja HRIS
                        </span>
                        <p className="mt-4 max-w-[26ch] text-xl font-semibold tracking-tight [overflow-wrap:anywhere] text-white sm:text-2xl md:text-3xl md:leading-snug">
                            Data yang sama. Keputusan yang lebih mudah.
                        </p>
                        <p className="mt-5 max-w-[38ch] text-sm leading-6 text-white/75">
                            Satukan operasi HR harian dalam satu sistem yang
                            rapi, mudah ditelusuri, dan siap digunakan tim.
                        </p>
                    </div>

                    <nav
                        aria-label="Tautan footer"
                        className="grid min-w-0 grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3"
                    >
                        <div className="min-w-0">
                            <p className="text-xs font-semibold tracking-[0.12em] text-[#c4b5fd] uppercase">
                                Produk
                            </p>
                            <div className="mt-5 grid gap-3 text-sm font-medium text-white/90">
                                <Link
                                    href="/#product"
                                    className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    Produk
                                </Link>
                                <Link
                                    href="/features"
                                    className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    Fitur
                                </Link>
                                <Link
                                    href="/software-hris"
                                    className="whitespace-nowrap font-semibold text-white transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    Software HRIS
                                </Link>
                                <Link
                                    href="/#pricing"
                                    className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    Harga
                                </Link>
                            </div>
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-semibold tracking-[0.12em] text-[#c4b5fd] uppercase">
                                Jelajahi
                            </p>
                            <div className="mt-5 grid gap-3 text-sm font-medium text-white/90">
                                <Link
                                    href="/#solutions"
                                    className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    Solusi
                                </Link>
                                <Link
                                    href="/berita"
                                    className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    Berita
                                </Link>
                                <Link
                                    href="/careers"
                                    className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    Karier
                                </Link>
                            </div>
                        </div>
                        <div className="col-span-2 min-w-0 sm:col-span-1">
                            <p className="text-xs font-semibold tracking-[0.12em] text-[#c4b5fd] uppercase">
                                Mulai
                            </p>
                            <div className="mt-5 grid gap-3 text-sm font-medium text-white/90">
                                <Link
                                    href={resolvedTrialHref}
                                    className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    {trialLabel}
                                </Link>
                                <Link
                                    href="/contact"
                                    className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                >
                                    Kontak kami
                                </Link>
                                {!hasUser ? (
                                    <Link
                                        href={login().url}
                                        className="whitespace-nowrap transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                    >
                                        Masuk
                                    </Link>
                                ) : null}
                            </div>
                        </div>
                    </nav>
                </div>

                <div className="mt-14 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                        <Link
                            href="/"
                            aria-label="Eduja, halaman utama"
                            className="inline-flex size-14 items-center justify-center rounded-[var(--landing-radius-card)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c4b5fd]"
                        >
                            <img
                                src="/humi-mark-footer.png"
                                width={64}
                                height={64}
                                className="size-14 object-contain"
                                alt="Eduja"
                            />
                        </Link>
                        <div
                            className="h-8 w-px bg-white/15"
                            aria-hidden="true"
                        />
                        <div
                            className="inline-flex items-center rounded-md bg-white px-2.5 py-1.5"
                            title="Penyelenggara Sistem Elektronik (PSE) Terdaftar di Kementerian Komunikasi dan Digital"
                        >
                            <img
                                src="/images/logo-pse.webp"
                                alt="Penyelenggara Sistem Elektronik (PSE) Terdaftar di Kominfo"
                                width={120}
                                height={56}
                                className="h-8 w-auto object-contain sm:h-9"
                                loading="lazy"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/75">
                        <span className="whitespace-nowrap">
                            © {new Date().getFullYear()} Eduja
                        </span>
                        <span className="whitespace-nowrap">
                            HR lebih rapi, tim lebih siap.
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
