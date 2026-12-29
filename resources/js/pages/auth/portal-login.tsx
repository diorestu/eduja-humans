import { Head, Link, useForm } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowRight,
    Download,
    IdCard,
    Smartphone,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import SeoHead from '@/components/seo-head';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{
        outcome: 'accepted' | 'dismissed';
        platform: string;
    }>;
};

const isPwaStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    ('standalone' in window.navigator &&
        (window.navigator as Navigator & { standalone?: boolean })
            .standalone === true);

export default function PortalLogin() {
    const form = useForm({
        employee_code: '',
        phone: '',
    });
    const employeeCodeRef = useRef<HTMLInputElement>(null);
    const phoneRef = useRef<HTMLInputElement>(null);
    const [installPrompt, setInstallPrompt] =
        useState<BeforeInstallPromptEvent | null>(null);

    useEffect(() => {
        if (isPwaStandalone()) {
            return;
        }

        const handleBeforeInstallPrompt = (event: Event) => {
            event.preventDefault();
            setInstallPrompt(event as BeforeInstallPromptEvent);
        };

        const handleAppInstalled = () => {
            setInstallPrompt(null);
        };

        window.addEventListener(
            'beforeinstallprompt',
            handleBeforeInstallPrompt,
        );
        window.addEventListener('appinstalled', handleAppInstalled);

        return () => {
            window.removeEventListener(
                'beforeinstallprompt',
                handleBeforeInstallPrompt,
            );
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);

    useEffect(() => {
        if (form.errors.employee_code) {
            employeeCodeRef.current?.focus();
            return;
        }
        if (form.errors.phone) {
            phoneRef.current?.focus();
        }
    }, [form.errors.employee_code, form.errors.phone]);

    const handleInstallPwa = async () => {
        if (!installPrompt) {
            return;
        }

        await installPrompt.prompt();
        const choice = await installPrompt.userChoice;

        if (choice.outcome === 'accepted') {
            setInstallPrompt(null);
        }
    };

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.post('/portal/login/authenticate');
    };

    return (
        <>
            <Head title="ESS (Employee Self-Service) | Eduja Corporate">
                <meta name="theme-color" content="#5e17eb" />
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta
                    name="apple-mobile-web-app-status-bar-style"
                    content="default"
                />
                <meta name="apple-mobile-web-app-title" content="Eduja ESS" />
                <meta name="application-name" content="Eduja ESS" />
                <link rel="manifest" href="/manifest.webmanifest" />
                <link
                    rel="apple-touch-icon"
                    href="/icons/apple-touch-icon.png?v=2"
                />
            </Head>
            <SeoHead
                title="ESS (Employee Self-Service) | Eduja Corporate"
                description="Masuk ke ESS (Employee Self-Service) menggunakan ID karyawan dan nomor WhatsApp terdaftar."
                canonicalPath="/portal/login"
                noIndex
            />

            <main className="grid min-h-screen overflow-x-clip bg-[var(--landing-color-paper)] text-[var(--landing-color-ink)] antialiased lg:grid-cols-2">
                {/* Left Obsidian Brand Stage (Desktop) */}
                <section
                    aria-label="Identitas ESS Eduja Corporate"
                    className="hidden flex-col justify-between bg-[var(--landing-color-obsidian)] p-12 text-white lg:flex xl:p-16"
                >
                    <Link
                        href="/"
                        className="inline-flex w-fit items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <img
                            src="/logo.png?v=2"
                            alt="Eduja"
                            width={34}
                            height={34}
                            className="size-[34px] rounded-[9px] object-cover"
                        />
                        <div className="flex items-baseline gap-2">
                            <span className="text-lg font-semibold tracking-[-0.025em] text-white">
                                Eduja
                            </span>
                            <span className="text-xs font-medium text-white/60">
                                ESS
                            </span>
                        </div>
                    </Link>

                    <div className="max-w-md">
                        <p className="text-sm font-medium text-[#c4b5fd]">
                            Employee Self-Service
                        </p>
                        <h2 className="mt-3 text-4xl leading-[1.1] font-semibold tracking-[-0.035em] text-white xl:text-[2.75rem]">
                            Ruang kerja Anda. Dalam satu langkah.
                        </h2>
                        <p className="mt-5 text-base leading-7 text-white/70">
                            Absensi, cuti, lembur, dan slip gaji terhubung dalam
                            satu portal yang tenang dan mudah digunakan setiap
                            hari.
                        </p>

                        <ul className="mt-10 space-y-3 border-t border-white/15 pt-8 text-sm text-white/80">
                            <li>Absensi web &amp; mobile sesuai lokasi kerja</li>
                            <li>Pengajuan cuti, izin, dan lembur mandiri</li>
                            <li>Akses slip gaji dan riwayat kehadiran</li>
                        </ul>
                    </div>

                    <footer className="flex items-center justify-between text-xs text-white/50">
                        <span>Eduja Corporate</span>
                        <span>© {new Date().getFullYear()}</span>
                    </footer>
                </section>

                {/* Right Clean Form Panel */}
                <section
                    aria-labelledby="portal-login-title"
                    className="flex min-h-screen flex-col justify-between bg-[var(--landing-color-paper)] px-6 py-8 sm:px-10 lg:px-16"
                >
                    {/* Top Brand Bar (Mobile / Tablet) */}
                    <div className="flex items-center justify-between lg:justify-end">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] lg:hidden"
                        >
                            <img
                                src="/logo.png?v=2"
                                alt="Eduja"
                                width={30}
                                height={30}
                                className="size-[30px] rounded-[8px] object-cover"
                            />
                            <span className="text-base font-semibold tracking-[-0.02em] text-[var(--landing-color-ink)]">
                                Eduja
                            </span>
                            <span className="text-xs font-medium text-[var(--landing-color-muted)]">
                                ESS
                            </span>
                        </Link>

                        <Link
                            href={login().url}
                            className="inline-flex min-h-10 items-center text-xs font-medium text-[var(--landing-color-muted)] transition-colors hover:text-[var(--landing-color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] sm:text-sm"
                        >
                            Login Admin
                        </Link>
                    </div>

                    {/* Centered Sign-In Form */}
                    <div className="mx-auto w-full max-w-sm py-12">
                        <header>
                            <p className="text-xs font-medium tracking-[0.02em] text-[var(--landing-color-accent)]">
                                Portal Karyawan
                            </p>
                            <h1
                                id="portal-login-title"
                                className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--landing-color-ink)] sm:text-[2.125rem]"
                            >
                                Masuk ESS
                            </h1>
                            <p className="mt-2 text-sm leading-6 text-[var(--landing-color-ink-soft)]">
                                Masukkan ID karyawan dan nomor WhatsApp yang
                                terdaftar di perusahaan Anda.
                            </p>
                        </header>

                        <form
                            onSubmit={submit}
                            className="mt-8 space-y-5"
                            noValidate
                        >
                            <div className="space-y-2">
                                <Label
                                    htmlFor="employee_code"
                                    className="text-sm font-medium text-[var(--landing-color-ink)]"
                                >
                                    ID Karyawan
                                </Label>
                                <div className="relative">
                                    <IdCard
                                        aria-hidden="true"
                                        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[var(--landing-color-muted)]"
                                    />
                                    <Input
                                        ref={employeeCodeRef}
                                        id="employee_code"
                                        name="employee_code"
                                        type="text"
                                        value={form.data.employee_code}
                                        onChange={(event) =>
                                            form.setData(
                                                'employee_code',
                                                event.target.value,
                                            )
                                        }
                                        autoComplete="username"
                                        autoCapitalize="characters"
                                        enterKeyHint="next"
                                        placeholder="Contoh: EMP001"
                                        required
                                        aria-invalid={Boolean(
                                            form.errors.employee_code,
                                        )}
                                        aria-describedby={
                                            form.errors.employee_code
                                                ? 'employee_code_error'
                                                : undefined
                                        }
                                        className="h-12 rounded-xl border-[var(--landing-color-rule)] bg-[var(--landing-color-surface-soft)] pl-10 text-sm text-[var(--landing-color-ink)] transition-colors placeholder:text-[var(--landing-color-muted)] focus-visible:border-[var(--landing-color-accent)] focus-visible:bg-[var(--landing-color-paper)] focus-visible:ring-2 focus-visible:ring-[var(--landing-color-accent)]/20"
                                    />
                                </div>
                                {form.errors.employee_code ? (
                                    <p
                                        id="employee_code_error"
                                        role="alert"
                                        className="flex items-start gap-2 text-xs font-medium text-red-600"
                                    >
                                        <AlertCircle
                                            aria-hidden="true"
                                            className="mt-0.5 size-3.5 shrink-0"
                                        />
                                        <span>{form.errors.employee_code}</span>
                                    </p>
                                ) : null}
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="phone"
                                    className="text-sm font-medium text-[var(--landing-color-ink)]"
                                >
                                    Nomor WhatsApp
                                </Label>
                                <div className="relative">
                                    <Smartphone
                                        aria-hidden="true"
                                        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[var(--landing-color-muted)]"
                                    />
                                    <Input
                                        ref={phoneRef}
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        inputMode="tel"
                                        value={form.data.phone}
                                        onChange={(event) =>
                                            form.setData(
                                                'phone',
                                                event.target.value,
                                            )
                                        }
                                        autoComplete="tel"
                                        enterKeyHint="done"
                                        placeholder="0812 3456 7890"
                                        required
                                        aria-invalid={Boolean(
                                            form.errors.phone,
                                        )}
                                        aria-describedby={
                                            form.errors.phone
                                                ? 'phone_error'
                                                : undefined
                                        }
                                        className="h-12 rounded-xl border-[var(--landing-color-rule)] bg-[var(--landing-color-surface-soft)] pl-10 text-sm text-[var(--landing-color-ink)] transition-colors placeholder:text-[var(--landing-color-muted)] focus-visible:border-[var(--landing-color-accent)] focus-visible:bg-[var(--landing-color-paper)] focus-visible:ring-2 focus-visible:ring-[var(--landing-color-accent)]/20"
                                    />
                                </div>
                                {form.errors.phone ? (
                                    <p
                                        id="phone_error"
                                        role="alert"
                                        className="flex items-start gap-2 text-xs font-medium text-red-600"
                                    >
                                        <AlertCircle
                                            aria-hidden="true"
                                            className="mt-0.5 size-3.5 shrink-0"
                                        />
                                        <span>{form.errors.phone}</span>
                                    </p>
                                ) : null}
                            </div>

                            <button
                                type="submit"
                                disabled={form.processing}
                                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--landing-radius-control)] bg-[var(--landing-color-accent)] px-6 text-sm font-medium text-[var(--landing-color-accent-ink)] transition-colors hover:bg-[var(--landing-color-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] disabled:pointer-events-none disabled:opacity-60"
                            >
                                {form.processing ? (
                                    <>
                                        <Spinner aria-hidden="true" />
                                        <span>Memeriksa akun...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Masuk ke ESS</span>
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="size-4"
                                        />
                                    </>
                                )}
                            </button>
                        </form>

                        {installPrompt ? (
                            <button
                                type="button"
                                onClick={handleInstallPwa}
                                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--landing-radius-control)] border border-[var(--landing-color-rule)] bg-transparent px-4 text-sm font-medium text-[var(--landing-color-ink)] transition-colors hover:border-[var(--landing-color-ink)] hover:bg-[var(--landing-color-surface-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                            >
                                <Download
                                    aria-hidden="true"
                                    className="size-4 shrink-0"
                                />
                                <span>Instal Aplikasi ESS</span>
                            </button>
                        ) : null}

                        <p className="mt-8 text-center text-xs text-[var(--landing-color-muted)]">
                            Mengalami kendala masuk? Hubungi tim HR perusahaan
                            Anda.
                        </p>
                    </div>

                    <footer className="flex items-center justify-between text-xs text-[var(--landing-color-muted)] lg:justify-end">
                        <span className="lg:hidden">Eduja Corporate</span>
                        <span>Your Corporate Management Partner</span>
                    </footer>
                </section>
            </main>
        </>
    );
}
