import { Link } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { login } from '@/routes';

export const landingPrimaryActionClass =
    'inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--landing-radius-control)] bg-[var(--landing-color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--landing-color-accent-ink)] transition-colors duration-[var(--landing-duration-state)] ease-[var(--landing-ease-out)] hover:bg-[var(--landing-color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] aria-disabled:pointer-events-none aria-disabled:opacity-50';

export const landingSecondaryActionClass =
    'inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--landing-radius-control)] border border-[var(--landing-color-rule)] bg-[var(--landing-color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--landing-color-ink)] transition-colors duration-[var(--landing-duration-state)] ease-[var(--landing-ease-out)] hover:border-[var(--landing-color-accent)] hover:text-[var(--landing-color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] aria-disabled:pointer-events-none aria-disabled:opacity-50';

const navLinks = [
    { label: 'Produk', href: '/#product' },
    { label: 'Solusi', href: '/#solutions' },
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
        <header className="fixed inset-x-0 top-0 z-[var(--landing-z-sticky)] border-b border-[var(--landing-color-rule)] bg-[var(--landing-color-paper)]">
            <nav
                aria-label="Navigasi utama"
                className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
            >
                <Link
                    href="/"
                    aria-label="Eduja, halaman utama"
                    className="flex h-11 shrink-0 items-center gap-2.5 rounded-[var(--landing-radius-control)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                >
                    <img
                        src="/logo.png"
                        width={32}
                        height={32}
                        className="size-8 rounded-lg object-cover"
                        alt="Eduja"
                    />
                    <span className="text-xl font-bold tracking-tight text-[var(--landing-color-ink)]">
                        Eduja
                    </span>
                </Link>

                <div className="hidden items-center lg:flex">
                    {navLinks.map(({ label, href }) => (
                        <Link
                            key={href}
                            href={href}
                            className="inline-flex min-h-11 items-center rounded-[var(--landing-radius-control)] px-3 text-sm font-medium whitespace-nowrap text-[var(--landing-color-ink-soft)] transition-colors hover:text-[var(--landing-color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                        >
                            {label}
                        </Link>
                    ))}
                </div>

                <div className="landing-nav-actions flex shrink-0 items-center gap-2">
                    {!hasUser ? (
                        <Link
                            href={login().url}
                            className="hidden min-h-11 items-center rounded-[var(--landing-radius-control)] px-3 text-sm font-medium whitespace-nowrap text-[var(--landing-color-ink-soft)] transition-colors hover:text-[var(--landing-color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] sm:inline-flex"
                        >
                            Masuk
                        </Link>
                    ) : null}

                    <Link
                        href={trialHref}
                        className={landingPrimaryActionClass}
                    >
                        <span className="sm:hidden">
                            {hasUser ? 'Dashboard' : 'Trial 14 Hari'}
                        </span>
                        <span className="hidden sm:inline">
                            {hasUser ? 'Buka Dashboard' : 'Mulai Trial 14 Hari'}
                        </span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-expanded={isMobileMenuOpen}
                        aria-label={
                            isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'
                        }
                        className="inline-flex size-11 items-center justify-center rounded-[var(--landing-radius-control)] border border-[var(--landing-color-rule)] bg-[var(--landing-color-surface)] text-[var(--landing-color-ink)] transition-colors hover:bg-[var(--landing-color-surface-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] lg:hidden"
                    >
                        {isMobileMenuOpen ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div
                    id="mobile-nav-menu"
                    className="border-t border-[var(--landing-color-rule)] bg-[var(--landing-color-surface)] px-5 py-6 shadow-[var(--landing-shadow-panel)] sm:px-8 lg:hidden"
                >
                    <div className="grid gap-2">
                        {navLinks.map(({ label, href }) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex min-h-12 items-center rounded-[var(--landing-radius-card)] px-4 text-base font-medium text-[var(--landing-color-ink)] transition-colors hover:bg-[var(--landing-color-surface-soft)]"
                            >
                                {label}
                            </Link>
                        ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-3 border-t border-[var(--landing-color-rule)] pt-6">
                        {!hasUser ? (
                            <Link
                                href={login().url}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={landingSecondaryActionClass}
                            >
                                Masuk ke Akun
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
