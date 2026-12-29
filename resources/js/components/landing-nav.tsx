import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { login } from '@/routes';

export const landingPrimaryActionClass =
    'inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--landing-radius-control)] bg-[var(--landing-color-accent)] px-6 py-2.5 text-sm font-medium tracking-[-0.01em] text-[var(--landing-color-accent-ink)] transition-colors duration-200 hover:bg-[var(--landing-color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] aria-disabled:pointer-events-none aria-disabled:opacity-50';

export const landingSecondaryActionClass =
    'inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-[var(--landing-radius-control)] border border-[var(--landing-color-rule)] bg-transparent px-6 py-2.5 text-sm font-medium tracking-[-0.01em] text-[var(--landing-color-ink)] transition-colors duration-200 hover:border-[var(--landing-color-ink)] hover:bg-[var(--landing-color-surface-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] aria-disabled:pointer-events-none aria-disabled:opacity-50';

const navLinks = [
    { label: 'Produk', href: '/#product' },
    { label: 'Industri', href: '/#solutions' },
    { label: 'Fitur', href: '/features' },
    { label: 'Harga', href: '/#pricing' },
    { label: 'Berita', href: '/berita' },
    { label: 'Kontak', href: '/contact' },
];

export function LandingNav({
    hasUser,
    trialHref,
}: {
    hasUser: boolean;
    trialHref: string;
}) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        if (!isMobileMenuOpen) {
            return;
        }
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isMobileMenuOpen]);

    return (
        <header className="fixed inset-x-0 top-0 z-[var(--landing-z-sticky)] border-b border-[var(--landing-color-rule)]/70 bg-[color-mix(in_srgb,var(--landing-color-paper)_84%,transparent)] backdrop-blur-md">
            <nav
                aria-label="Navigasi utama"
                className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
            >
                <Link
                    href="/"
                    aria-label="Eduja, halaman utama"
                    className="flex h-11 shrink-0 items-center gap-2 rounded-[var(--landing-radius-control)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                >
                    <img
                        src="/logo.png?v=2"
                        width={26}
                        height={26}
                        className="size-[26px] rounded-[7px] object-cover"
                        alt="Eduja"
                    />
                    <span className="text-[17px] font-semibold tracking-[-0.025em] text-[var(--landing-color-ink)]">
                        Eduja
                    </span>
                </Link>

                <div className="hidden items-center gap-1 lg:flex">
                    {navLinks.map(({ label, href }) => (
                        <Link
                            key={href}
                            href={href}
                            className="inline-flex min-h-11 items-center px-3 text-[13px] font-normal whitespace-nowrap text-[var(--landing-color-ink-soft)] transition-colors hover:text-[var(--landing-color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                        >
                            {label}
                        </Link>
                    ))}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    {!hasUser ? (
                        <Link
                            href={login().url}
                            className="hidden min-h-11 items-center px-3 text-[13px] font-normal whitespace-nowrap text-[var(--landing-color-ink-soft)] transition-colors hover:text-[var(--landing-color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] sm:inline-flex"
                        >
                            Masuk
                        </Link>
                    ) : null}

                    <Link
                        href={trialHref}
                        className="inline-flex min-h-9 items-center justify-center rounded-[var(--landing-radius-control)] bg-[var(--landing-color-accent)] px-4 text-[13px] font-medium whitespace-nowrap text-[var(--landing-color-accent-ink)] transition-colors hover:bg-[var(--landing-color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                    >
                        {hasUser ? 'Dashboard' : 'Coba 14 Hari'}
                    </Link>

                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-expanded={isMobileMenuOpen}
                        aria-label={
                            isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'
                        }
                        className="inline-flex size-11 items-center justify-center rounded-full text-[var(--landing-color-ink)] transition-colors hover:bg-[var(--landing-color-surface-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] lg:hidden"
                    >
                        {isMobileMenuOpen ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>
            </nav>

            {isMobileMenuOpen && (
                <div
                    id="mobile-nav-menu"
                    className="border-t border-[var(--landing-color-rule)] bg-[var(--landing-color-paper)] px-5 py-6 sm:px-8 lg:hidden"
                >
                    <div className="divide-y divide-[var(--landing-color-rule)]/70">
                        {navLinks.map(({ label, href }) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex min-h-12 items-center text-lg font-medium tracking-[-0.015em] text-[var(--landing-color-ink)] transition-colors hover:text-[var(--landing-color-accent)]"
                            >
                                {label}
                            </Link>
                        ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-3">
                        {!hasUser ? (
                            <Link
                                href={login().url}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={landingSecondaryActionClass}
                            >
                                Masuk
                            </Link>
                        ) : null}

                        <Link
                            href={trialHref}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={landingPrimaryActionClass}
                        >
                            {hasUser ? 'Buka Dashboard' : 'Mulai Trial 14 Hari'}
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
