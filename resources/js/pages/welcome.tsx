import { Link, usePage } from '@inertiajs/react';
import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { LandingFooter } from '@/components/landing-footer';
import {
    LandingNav,
    landingPrimaryActionClass,
} from '@/components/landing-nav';
import SeoHead from '@/components/seo-head';
import { dashboard, login, register } from '@/routes';

type WelcomeProps = {
    canRegister?: boolean;
};

type ShowcaseId = 'data' | 'absensi' | 'approval' | 'payroll';

type ShowcaseChapter = {
    id: ShowcaseId;
    label: string;
    headline: string;
    summary: string;
    points: string[];
    connection: string;
};

type IndustryItem = {
    title: string;
    caption: string;
    description: string;
    href: string;
};

type FaqItem = {
    question: string;
    answer: string;
};

const PRICE_STANDARD = 7900;
const PRICE_PRO = 9900;

const WHATSAPP_CONTACT_URL =
    'https://wa.me/6285710999144?text=Halo%20Eduja%2C%20saya%20ingin%20konsultasi%20tentang%20Eduja%20Corporate.';
const SEO_TITLE = 'Eduja Corporate - Your Corporate Management Partner';
const SEO_DESCRIPTION =
    'Eduja Corporate - Your Corporate Management Partner. Satu platform untuk data karyawan, absensi multi-lokasi, jadwal shift, approval, dan payroll.';
const SEO_KEYWORDS =
    'Eduja Corporate, Your Corporate Management Partner, software HRIS Indonesia, aplikasi HRIS, aplikasi absensi karyawan, software payroll Indonesia, manajemen karyawan, portal karyawan';

const idr = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

const pillars = [
    {
        title: 'Satu sumber data.',
        body: 'Profil, kontrak, jabatan, dan dokumen setiap karyawan selalu berada di catatan yang sama.',
    },
    {
        title: 'Jejak yang jelas.',
        body: 'Setiap kehadiran, koreksi, cuti, dan persetujuan tercatat rapi beserta waktu dan peninjaunya.',
    },
    {
        title: 'Siap untuk payroll.',
        body: 'Data operasional yang sudah disetujui langsung mengalir ke penggajian dan slip gaji digital.',
    },
];

const showcaseChapters: ShowcaseChapter[] = [
    {
        id: 'data',
        label: 'Data',
        headline: 'Seluruh tim dalam satu pandangan.',
        summary:
            'Tinggalkan spreadsheet yang tersebar. Kelola identitas, struktur divisi, sub-company, kontrak, dan dokumen resmi dalam profil yang konsisten.',
        points: [
            'Profil karyawan dan arsip dokumen',
            'Struktur divisi, jabatan, dan sub-company',
            'Riwayat kontrak, mutasi, dan masa kerja',
            'Import data awal dari Excel',
        ],
        connection:
            'Setiap perubahan penempatan langsung menyesuaikan jadwal, jalur approval, dan komponen gaji.',
    },
    {
        id: 'absensi',
        label: 'Absensi',
        headline: 'Presisi di setiap titik kerja.',
        summary:
            'Catat kehadiran lewat web atau mobile dengan batas radius multi-lokasi, pengaturan WFA, dan roster shift yang mengikuti operasional.',
        points: [
            'Check in dan check out via web & mobile',
            'Multi-lokasi kantor atau site dengan radius',
            'Roster shift harian dan pola kerja',
            'Koreksi absensi lengkap dengan riwayat log',
        ],
        connection:
            'Rekap keterlambatan, izin, dan lembur yang disetujui otomatis menjadi dasar perhitungan payroll.',
    },
    {
        id: 'approval',
        label: 'Approval',
        headline: 'Keputusan bergerak tanpa menunggu.',
        summary:
            'Karyawan mengajukan cuti, izin, lembur, dan reimbursement dari portal mandiri. Atasan dan HR meninjau semuanya dalam satu antrean.',
        points: [
            'Pengajuan mandiri lewat portal karyawan',
            'Approval berjenjang sesuai peran',
            'Formulir cuti PDF siap unduh dan cetak',
            'Notifikasi status setiap pengajuan',
        ],
        connection:
            'Setiap persetujuan menyimpan nama peninjau, waktu keputusan, dan catatan untuk audit internal.',
    },
    {
        id: 'payroll',
        label: 'Payroll',
        headline: 'Tuntas dalam satu alur kerja.',
        summary:
            'Satukan gaji pokok, tunjangan, potongan, BPJS, PPh 21, dan kasbon agar setiap periode penggajian berjalan teratur.',
        points: [
            'Komponen tunjangan dan potongan fleksibel',
            'Kalkulasi BPJS dan PPh 21 terstruktur',
            'Cicilan kasbon terhubung otomatis',
            'Slip gaji digital dan ekspor laporan',
        ],
        connection:
            'Setelah periode dirilis, slip gaji langsung tersedia di portal masing-masing karyawan.',
    },
];

const industries: IndustryItem[] = [
    {
        title: 'Outsourcing',
        caption: 'Multi-lokasi & sub-company',
        description:
            'Pantau penempatan klien, absensi lapangan, payroll per unit, dan kontrol kehadiran lintas area.',
        href: '/hris-outsourcing',
    },
    {
        title: 'Retail & F&B',
        caption: 'Shift cabang & tim outlet',
        description:
            'Susun jadwal cabang, absensi gerai, lembur, cuti, dan penggajian dari satu sistem pusat.',
        href: '/hris-retail-fnb',
    },
    {
        title: 'Manufaktur & Shift',
        caption: 'Roster & disiplin produksi',
        description:
            'Atur pola roster pabrik, koreksi absensi, lembur, serta rekap performa operasional tim.',
        href: '/hris-manufaktur-shift',
    },
];

const standardFeatures = [
    'Data karyawan dan struktur organisasi',
    'Absensi web & mobile dengan validasi lokasi',
    'Jadwal kerja dan roster shift',
    'Pengajuan cuti, izin, dan lembur',
    'Approval berjenjang sesuai peran',
    'Portal karyawan mandiri',
    'Notifikasi dan pengumuman internal',
    'Formulir cuti PDF dan laporan kehadiran',
];

const proFeatures = [
    'Semua fitur pada paket Standard',
    'Penggajian (Payroll) dan slip gaji digital',
    'Kalkulasi BPJS dan PPh 21',
    'Kasbon dan Reimbursement',
    'Rekrutmen dan manajemen pelamar',
    'Evaluasi Performance karyawan',
    'Asset Management perusahaan',
    'Dukungan prioritas dan kustomisasi laporan',
];

const faqs: FaqItem[] = [
    {
        question: 'Apa saja yang tersedia selama Free Trial 14 Hari?',
        answer: 'Selama 14 hari kalender, tim Anda dapat menguji seluruh alur inti Eduja Corporate: data karyawan, lokasi absensi, jadwal shift, pengajuan cuti, lembur, approval, dan portal karyawan.',
    },
    {
        question: 'Apa beda paket Standard dan Pro?',
        answer: 'Standard (Rp 7.900/karyawan/bulan) mencakup seluruh operasional HR inti, absensi, shift, cuti, lembur, dan portal karyawan. Pro (Rp 9.900/karyawan/bulan) menambahkan Payroll, BPJS, PPh 21, Kasbon, Reimbursement, Rekrutmen, Performance, Asset Management, dan dukungan prioritas.',
    },
    {
        question: 'Apakah mendukung absensi di lebih dari satu lokasi?',
        answer: 'Ya. Karyawan dapat ditempatkan di banyak lokasi kantor atau site sub-company dengan radius masing-masing, serta kebijakan WFA sesuai jadwal.',
    },
    {
        question: 'Apakah data karyawan lama bisa diimpor?',
        answer: 'Bisa. Anda dapat mengimpor data awal dari berkas Excel, meninjau hasilnya, lalu langsung menggunakannya untuk operasional harian.',
    },
];

function ProductShowcase() {
    const [activeId, setActiveId] = useState<ShowcaseId>('data');
    const active =
        showcaseChapters.find((item) => item.id === activeId) ??
        showcaseChapters[0];

    return (
        <div className="mx-auto max-w-5xl">
            <div className="flex justify-center">
                <div
                    role="tablist"
                    aria-label="Bagian utama Eduja Corporate"
                    className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-[var(--landing-color-surface-strong)] p-1"
                >
                    {showcaseChapters.map((item) => {
                        const isActive = item.id === active.id;

                        return (
                            <button
                                key={item.id}
                                role="tab"
                                type="button"
                                id={`showcase-tab-${item.id}`}
                                aria-selected={isActive}
                                aria-controls={`showcase-panel-${item.id}`}
                                onClick={() => setActiveId(item.id)}
                                className={
                                    isActive
                                        ? 'min-h-10 rounded-full bg-[var(--landing-color-paper)] px-5 text-sm font-medium text-[var(--landing-color-ink)] shadow-[var(--landing-shadow-float)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]'
                                        : 'min-h-10 rounded-full px-5 text-sm font-medium text-[var(--landing-color-muted)] transition-colors hover:text-[var(--landing-color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]'
                                }
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div
                role="tabpanel"
                id={`showcase-panel-${active.id}`}
                aria-labelledby={`showcase-tab-${active.id}`}
                className="mt-10 grid gap-10 rounded-[var(--landing-radius-panel)] bg-[var(--landing-color-paper)] p-8 shadow-[var(--landing-shadow-float)] sm:p-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-14"
            >
                <div className="min-w-0">
                    <h3 className="text-3xl leading-tight font-semibold tracking-[-0.03em] text-[var(--landing-color-ink)] sm:text-4xl">
                        {active.headline}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-7 text-[var(--landing-color-ink-soft)]">
                        {active.summary}
                    </p>
                    <p className="mt-6 border-t border-[var(--landing-color-rule)] pt-5 text-sm leading-6 text-[var(--landing-color-muted)]">
                        {active.connection}
                    </p>
                </div>

                <ul className="space-y-4 border-t border-[var(--landing-color-rule)] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                    {active.points.map((point) => (
                        <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-6 font-medium text-[var(--landing-color-ink)]"
                        >
                            <Check
                                className="mt-1 size-4 shrink-0 text-[var(--landing-color-accent)]"
                                aria-hidden="true"
                            />
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function FaqRow({ item }: { item: FaqItem }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-t border-[var(--landing-color-rule)]">
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
                className="flex min-h-18 w-full items-center justify-between gap-6 py-5 text-left text-base font-medium tracking-[-0.01em] text-[var(--landing-color-ink)] transition-colors hover:text-[var(--landing-color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] sm:text-lg"
            >
                <span className="min-w-0 [overflow-wrap:anywhere]">
                    {item.question}
                </span>
                <ChevronDown
                    className={`size-5 shrink-0 text-[var(--landing-color-muted)] transition-transform duration-200 ${open ? 'rotate-180 text-[var(--landing-color-accent)]' : ''}`}
                    aria-hidden="true"
                />
            </button>
            {open ? (
                <p className="max-w-2xl pb-6 text-sm leading-7 text-[var(--landing-color-ink-soft)] sm:text-base">
                    {item.answer}
                </p>
            ) : null}
        </div>
    );
}

export default function Welcome({ canRegister = true }: WelcomeProps) {
    const page = usePage();
    const { auth } = page.props;
    const hasUser = Boolean(auth?.user);
    const trialHref = hasUser
        ? dashboard().url
        : canRegister
          ? register().url
          : login().url;
    const trialLabel = hasUser ? 'Buka Dashboard' : 'Mulai Trial 14 Hari';

    const structuredData = [
        {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Eduja Corporate - Your Corporate Management Partner',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web, Android, iOS',
            inLanguage: 'id-ID',
            description: SEO_DESCRIPTION,
            offers: [
                {
                    '@type': 'Offer',
                    name: 'Free Trial 14 Hari',
                    price: 0,
                    priceCurrency: 'IDR',
                },
                {
                    '@type': 'Offer',
                    name: 'Standard',
                    price: PRICE_STANDARD,
                    priceCurrency: 'IDR',
                },
                {
                    '@type': 'Offer',
                    name: 'Pro',
                    price: PRICE_PRO,
                    priceCurrency: 'IDR',
                },
            ],
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                },
            })),
        },
    ];

    return (
        <>
            <SeoHead
                title={SEO_TITLE}
                description={SEO_DESCRIPTION}
                keywords={SEO_KEYWORDS}
                structuredData={structuredData}
            />

            <div className="min-h-screen overflow-x-clip bg-[var(--landing-color-paper)] font-[var(--landing-font-body)] text-[var(--landing-color-ink)] antialiased">
                <LandingNav hasUser={hasUser} trialHref={trialHref} />

                <main>
                    {/* Chapter 1: Hero Showcase (Pure White) */}
                    <section className="px-5 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-28">
                        <div className="mx-auto max-w-4xl text-center">
                            <p className="text-sm font-medium tracking-[-0.01em] text-[var(--landing-color-accent)] sm:text-base">
                                Eduja Corporate
                            </p>
                            <h1 className="mt-3 text-4xl leading-[1.06] font-semibold tracking-[-0.04em] [overflow-wrap:anywhere] text-[var(--landing-color-ink)] sm:text-6xl lg:text-[4.5rem]">
                                Tenang di setiap keputusan.
                            </h1>
                            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed font-normal tracking-[-0.01em] text-[var(--landing-color-ink-soft)] sm:text-xl">
                                Your Corporate Management Partner. Data
                                karyawan, absensi, approval, dan payroll dalam
                                satu ruang kerja yang rapi.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                                <Link
                                    href={trialHref}
                                    className={landingPrimaryActionClass}
                                >
                                    {trialLabel}
                                </Link>
                                <a
                                    href="#pricing"
                                    className="inline-flex min-h-11 items-center gap-0.5 text-sm font-medium text-[var(--landing-color-accent)] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] sm:text-base"
                                >
                                    Lihat Harga
                                    <ChevronRight
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>

                        <figure className="mx-auto mt-14 max-w-6xl sm:mt-20">
                            <div className="overflow-hidden rounded-[var(--landing-radius-panel)] border border-[var(--landing-color-rule)] bg-[var(--landing-color-surface)] shadow-[var(--landing-shadow-panel)]">
                                <img
                                    src="/eduja-dashboard-preview.webp?v=1"
                                    width={2000}
                                    height={812}
                                    alt="Tampilan dashboard Eduja Corporate"
                                    className="w-full object-cover object-top"
                                />
                            </div>
                            <figcaption className="mt-4 text-center text-xs text-[var(--landing-color-muted)]">
                                Tampilan dashboard Eduja Corporate. Terdaftar
                                PSE Kominfo.
                            </figcaption>
                        </figure>
                    </section>

                    {/* Chapter 2: Obsidian Flagship Statement */}
                    <section className="bg-[var(--landing-color-obsidian)] px-5 py-24 text-white sm:px-8 sm:py-32">
                        <div className="mx-auto max-w-6xl">
                            <h2 className="mx-auto max-w-3xl text-center text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-white sm:text-5xl">
                                Dirancang agar setiap bagian saling terhubung.
                            </h2>

                            <div className="mt-16 grid gap-10 border-t border-white/15 pt-12 md:grid-cols-3 md:gap-12">
                                {pillars.map((pillar) => (
                                    <div key={pillar.title} className="min-w-0">
                                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">
                                            {pillar.title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
                                            {pillar.body}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Chapter 3: Interactive Product Showcase (Alabaster) */}
                    <section
                        id="product"
                        className="bg-[var(--landing-color-surface-soft)] px-5 py-24 sm:px-8 sm:py-32"
                    >
                        <div className="mx-auto max-w-6xl">
                            <header className="mx-auto max-w-2xl pb-12 text-center">
                                <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-[var(--landing-color-ink)] sm:text-5xl">
                                    Empat modul. Satu ritme kerja.
                                </h2>
                                <p className="mt-4 text-base leading-7 text-[var(--landing-color-ink-soft)] sm:text-lg">
                                    Pilih area untuk melihat bagaimana Eduja
                                    Corporate merapikan alur kerja harian.
                                </p>
                            </header>

                            <ProductShowcase />
                        </div>
                    </section>

                    {/* Chapter 4: Industries (Pure White) */}
                    <section
                        id="solutions"
                        className="px-5 py-24 sm:px-8 sm:py-32"
                    >
                        <div className="mx-auto max-w-5xl">
                            <header className="max-w-2xl pb-14">
                                <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-[var(--landing-color-ink)] sm:text-5xl">
                                    Mengikuti cara tim Anda bekerja.
                                </h2>
                            </header>

                            <div className="divide-y divide-[var(--landing-color-rule)] border-y border-[var(--landing-color-rule)]">
                                {industries.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className="group grid min-w-0 gap-4 py-8 transition-colors hover:bg-[var(--landing-color-surface-soft)]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] sm:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] sm:items-center sm:px-4"
                                    >
                                        <div className="min-w-0">
                                            <p className="text-xs font-medium text-[var(--landing-color-accent)]">
                                                {item.caption}
                                            </p>
                                            <h3 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-[var(--landing-color-ink)] sm:text-3xl">
                                                {item.title}
                                            </h3>
                                        </div>
                                        <div className="flex min-w-0 items-center justify-between gap-6">
                                            <p className="max-w-md text-sm leading-6 text-[var(--landing-color-ink-soft)] sm:text-base">
                                                {item.description}
                                            </p>
                                            <ChevronRight
                                                className="size-5 shrink-0 text-[var(--landing-color-accent)] transition-transform group-hover:translate-x-1"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Chapter 5: Pricing (Alabaster) — ONLY Free Trial 14 Hari, Standard Rp 7.900, Pro Rp 9.900 */}
                    <section
                        id="pricing"
                        className="bg-[var(--landing-color-surface-soft)] px-5 py-24 sm:px-8 sm:py-32"
                    >
                        <div className="mx-auto max-w-5xl">
                            <header className="mx-auto max-w-2xl text-center">
                                <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-[var(--landing-color-ink)] sm:text-5xl">
                                    Sederhana. Tanpa kejutan.
                                </h2>
                                <p className="mt-4 text-base leading-7 text-[var(--landing-color-ink-soft)] sm:text-lg">
                                    Mulai gratis selama 14 hari. Lanjutkan hanya
                                    dengan paket yang sesuai kebutuhan Anda.
                                </p>
                            </header>

                            {/* Free Trial 14 Hari */}
                            <div className="mt-14 flex flex-col gap-5 rounded-[var(--landing-radius-card)] bg-[var(--landing-color-paper)] p-7 shadow-[var(--landing-shadow-float)] sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-8">
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-[var(--landing-color-accent)]">
                                        Rp 0 selama 14 hari
                                    </p>
                                    <h3 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-[var(--landing-color-ink)]">
                                        Free Trial 14 Hari
                                    </h3>
                                    <p className="mt-1.5 text-sm leading-6 text-[var(--landing-color-ink-soft)]">
                                        Uji data karyawan, absensi, shift, cuti,
                                        approval, dan portal karyawan tanpa
                                        kartu kredit.
                                    </p>
                                </div>
                                <Link
                                    href={trialHref}
                                    className={`${landingPrimaryActionClass} shrink-0`}
                                >
                                    {hasUser
                                        ? 'Buka Dashboard'
                                        : 'Aktifkan Trial'}
                                </Link>
                            </div>

                            {/* Standard & Pro ONLY */}
                            <div className="mt-6 grid gap-6 md:grid-cols-2">
                                <article className="flex flex-col rounded-[var(--landing-radius-panel)] bg-[var(--landing-color-paper)] p-8 shadow-[var(--landing-shadow-float)] sm:p-10">
                                    <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--landing-color-ink)]">
                                        Standard
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-[var(--landing-color-ink-soft)]">
                                        Untuk operasional HR harian yang tertib.
                                    </p>
                                    <div className="mt-7 flex flex-wrap items-baseline gap-x-1.5 border-b border-[var(--landing-color-rule)] pb-7">
                                        <span className="text-4xl font-semibold tracking-[-0.035em] tabular-nums text-[var(--landing-color-ink)] sm:text-5xl">
                                            {idr.format(PRICE_STANDARD)}
                                        </span>
                                        <span className="text-sm text-[var(--landing-color-muted)]">
                                            /karyawan/bulan
                                        </span>
                                    </div>
                                    <ul className="mt-7 flex-1 space-y-3.5 text-sm text-[var(--landing-color-ink)]">
                                        {standardFeatures.map((feature) => (
                                            <li
                                                key={feature}
                                                className="flex items-start gap-3"
                                            >
                                                <Check
                                                    className="mt-0.5 size-4 shrink-0 text-[var(--landing-color-accent)]"
                                                    aria-hidden="true"
                                                />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={trialHref}
                                        className="mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-[var(--landing-radius-control)] border border-[var(--landing-color-rule)] px-6 text-sm font-medium text-[var(--landing-color-ink)] transition-colors hover:border-[var(--landing-color-ink)] hover:bg-[var(--landing-color-surface-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                                    >
                                        Pilih Standard
                                    </Link>
                                </article>

                                <article className="flex flex-col rounded-[var(--landing-radius-panel)] bg-[var(--landing-color-obsidian)] p-8 text-white shadow-[var(--landing-shadow-panel)] sm:p-10">
                                    <div className="flex items-center justify-between gap-3">
                                        <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white">
                                            Pro
                                        </h3>
                                        <span className="text-xs font-medium text-white/70">
                                            Lengkap
                                        </span>
                                    </div>
                                    <p className="mt-2 text-sm leading-6 text-white/75">
                                        Dari absensi sampai penggajian dan
                                        manajemen talenta.
                                    </p>
                                    <div className="mt-7 flex flex-wrap items-baseline gap-x-1.5 border-b border-white/15 pb-7">
                                        <span className="text-4xl font-semibold tracking-[-0.035em] tabular-nums text-white sm:text-5xl">
                                            {idr.format(PRICE_PRO)}
                                        </span>
                                        <span className="text-sm text-white/70">
                                            /karyawan/bulan
                                        </span>
                                    </div>
                                    <ul className="mt-7 flex-1 space-y-3.5 text-sm text-white/90">
                                        {proFeatures.map((feature) => (
                                            <li
                                                key={feature}
                                                className="flex items-start gap-3"
                                            >
                                                <Check
                                                    className="mt-0.5 size-4 shrink-0 text-[#c4b5fd]"
                                                    aria-hidden="true"
                                                />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={trialHref}
                                        className={`${landingPrimaryActionClass} mt-8 w-full`}
                                    >
                                        Pilih Pro
                                    </Link>
                                </article>
                            </div>
                        </div>
                    </section>

                    {/* Chapter 6: FAQ (Pure White) */}
                    <section id="faq" className="px-5 py-24 sm:px-8 sm:py-32">
                        <div className="mx-auto max-w-3xl">
                            <h2 className="pb-10 text-center text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-[var(--landing-color-ink)] sm:text-4xl">
                                Pertanyaan umum.
                            </h2>
                            <div className="border-b border-[var(--landing-color-rule)]">
                                {faqs.map((item) => (
                                    <FaqRow key={item.question} item={item} />
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Chapter 7: Closing Moment (Obsidian) */}
                    <section className="bg-[var(--landing-color-obsidian)] px-5 py-24 text-center text-white sm:px-8 sm:py-32">
                        <div className="mx-auto max-w-2xl">
                            <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-white sm:text-5xl">
                                Siap bekerja lebih tenang.
                            </h2>
                            <p className="mt-4 text-base leading-7 text-white/75 sm:text-lg">
                                Mulai dengan Free Trial 14 Hari hari ini.
                            </p>
                            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                                <Link
                                    href={trialHref}
                                    className={landingPrimaryActionClass}
                                >
                                    {trialLabel}
                                </Link>
                                <a
                                    href={WHATSAPP_CONTACT_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-0.5 text-sm font-medium text-white/90 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    Hubungi Tim
                                    <ChevronRight
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>
                    </section>
                </main>

                <LandingFooter hasUser={hasUser} trialHref={trialHref} />
            </div>
        </>
    );
}
