import { Link, usePage } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    Building2,
    CalendarCheck2,
    Check,
    ChevronDown,
    ChevronRight,
    Factory,
    FileCheck2,
    Fingerprint,
    Store,
    Users,
    WalletCards,
} from 'lucide-react';
import { useState } from 'react';
import { LandingFooter } from '@/components/landing-footer';
import {
    LandingNav,
    landingPrimaryActionClass,
    landingSecondaryActionClass,
} from '@/components/landing-nav';
import SeoHead from '@/components/seo-head';
import { dashboard, login, register } from '@/routes';

type WelcomeProps = {
    canRegister?: boolean;
};

type ProductArea = {
    id: 'employees' | 'attendance' | 'approvals' | 'payroll';
    label: string;
    title: string;
    description: string;
    icon: LucideIcon;
    outcomeLabel: string;
    outcomeDetail: string;
    capabilities: string[];
};

type WorkflowStage = {
    step: string;
    title: string;
    description: string;
};

type IndustrySolution = {
    title: string;
    description: string;
    focus: string;
    href: string;
    icon: LucideIcon;
};

type FaqItemData = {
    question: string;
    answer: string;
};

const PRICE_STANDARD = 7900;
const PRICE_PRO = 9900;

const WHATSAPP_CONTACT_URL =
    'https://wa.me/6285710999144?text=Halo%20Eduja%2C%20saya%20ingin%20konsultasi%20tentang%20HRIS.';
const SEO_TITLE = 'Eduja Corporate - Your Corporate Management Partner';
const SEO_DESCRIPTION =
    'Eduja Corporate - Your Corporate Management Partner. Platform HRIS Indonesia untuk mengelola data karyawan, absensi, shift, cuti, approval berjenjang, dan payroll dalam satu sistem terpadu.';
const SEO_KEYWORDS =
    'Eduja Corporate, Your Corporate Management Partner, software HRIS Indonesia, aplikasi HRIS, HR management system, aplikasi absensi karyawan, software payroll Indonesia, manajemen karyawan, aplikasi cuti karyawan, portal karyawan';

const idr = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

const valuePillars = [
    {
        title: 'Satu basis data karyawan',
        description:
            'Profil, jabatan, kontrak, dokumen, dan struktur organisasi tersimpan terpusat untuk HR maupun pimpinan.',
    },
    {
        title: 'Jejak persetujuan terdokumentasi',
        description:
            'Setiap koreksi kehadiran, pengajuan cuti, lembur, dan reimbursement tercatat dengan alur approval sesuai peran.',
    },
    {
        title: 'Terhubung langsung ke penggajian',
        description:
            'Rekap absensi, tunjangan, potongan, dan kasbon yang sudah disetujui mengalir ke perhitungan payroll dan slip gaji.',
    },
];

const productAreas: ProductArea[] = [
    {
        id: 'employees',
        label: 'Data Karyawan',
        title: 'Struktur organisasi dan riwayat kerja dalam satu catatan.',
        description:
            'Hentikan penyebaran data di banyak spreadsheet. Simpan identitas, penempatan, kontrak, dan dokumen resmi dalam profil yang konsisten.',
        icon: Users,
        outcomeLabel: 'Keterhubungan sistem',
        outcomeDetail:
            'Perubahan jabatan, status kerja, dan penempatan langsung berlaku pada jadwal, jalur approval, dan payroll.',
        capabilities: [
            'Profil karyawan dan arsip dokumen',
            'Hierarki divisi, jabatan, dan sub-company',
            'Riwayat kontrak, mutasi, dan masa kerja',
            'Import data awal dari berkas Excel',
        ],
    },
    {
        id: 'attendance',
        label: 'Absensi & Shift',
        title: 'Pencatatan kehadiran mengikuti pola operasional perusahaan.',
        description:
            'Kelola jam kerja reguler, roster shift, dan banyak titik lokasi absensi dengan validasi radius maupun pengaturan WFA.',
        icon: Fingerprint,
        outcomeLabel: 'Keterhubungan sistem',
        outcomeDetail:
            'Catatan keterlambatan, ketidakhadiran, dan koreksi yang disetujui menjadi dasar perhitungan lembur dan payroll.',
        capabilities: [
            'Check in dan check out via web serta mobile',
            'Multi-lokasi kantor atau site dengan batas radius',
            'Roster shift harian dan penjadwalan tim',
            'Pengajuan koreksi absensi dan riwayat log',
        ],
    },
    {
        id: 'approvals',
        label: 'Cuti & Approval',
        title: 'Alur persetujuan berjalan tertib lintas atasan dan HR.',
        description:
            'Karyawan mengajukan cuti, izin, lembur, atau reimbursement lewat portal mandiri sementara pengambil keputusan meninjau dalam satu antrean.',
        icon: FileCheck2,
        outcomeLabel: 'Keterhubungan sistem',
        outcomeDetail:
            'Setiap keputusan tersimpan lengkap beserta waktu dan catatan peninjau untuk kebutuhan audit internal.',
        capabilities: [
            'Pengajuan cuti, izin, dan sakit secara mandiri',
            'Pengaturan jalur approval berdasarkan peran',
            'Pengajuan lembur dan reimbursement terstruktur',
            'Notifikasi status pengajuan untuk tim',
        ],
    },
    {
        id: 'payroll',
        label: 'Payroll & Laporan',
        title: 'Perhitungan gaji mengacu pada data yang telah diverifikasi.',
        description:
            'Satukan komponen gaji pokok, tunjangan, potongan, BPJS, PPh 21, dan kasbon agar proses penggajian lebih rapi setiap periode.',
        icon: WalletCards,
        outcomeLabel: 'Keterhubungan sistem',
        outcomeDetail:
            'Slip gaji digital langsung tersedia di portal karyawan setelah periode payroll selesai disetujui.',
        capabilities: [
            'Komponen tunjangan dan potongan fleksibel',
            'Kalkulasi BPJS dan PPh 21 terstruktur',
            'Manajemen cicilan kasbon terintegrasi',
            'Penerbitan slip gaji dan ekspor laporan',
        ],
    },
];

const workflowStages: WorkflowStage[] = [
    {
        step: '01',
        title: 'Penyiapan struktur & data',
        description:
            'Masukkan data karyawan, divisi, jabatan, lokasi absensi, serta kebijakan kerja perusahaan.',
    },
    {
        step: '02',
        title: 'Pencatatan operasional harian',
        description:
            'Tim melakukan absensi, mengikuti jadwal shift, dan mengajukan cuti atau lembur melalui portal.',
    },
    {
        step: '03',
        title: 'Verifikasi & approval',
        description:
            'Atasan dan tim HR meninjau koreksi kehadiran serta pengajuan dengan jejak keputusan yang jelas.',
    },
    {
        step: '04',
        title: 'Payroll & pelaporan',
        description:
            'Proses penggajian berdasarkan rekap yang telah disetujui, lalu terbitkan slip gaji dan laporan.',
    },
];

const industrySolutions: IndustrySolution[] = [
    {
        icon: Building2,
        title: 'Outsourcing',
        focus: 'Multi-lokasi & sub-company',
        description:
            'Kelola sub-company, penempatan lokasi klien, absensi lapangan, payroll, dan kontrol kehadiran lintas area.',
        href: '/hris-outsourcing',
    },
    {
        icon: Store,
        title: 'Retail & F&B',
        focus: 'Shift cabang & tim outlet',
        description:
            'Susun jadwal cabang, pantau kehadiran lintas gerai, kelola lembur, cuti, dan penggajian secara terpusat.',
        href: '/hris-retail-fnb',
    },
    {
        icon: Factory,
        title: 'Manufaktur & Shift',
        focus: 'Roster & disiplin kehadiran',
        description:
            'Atur pola roster produksi, koreksi absensi, perhitungan lembur, serta rekap performa operasional tim.',
        href: '/hris-manufaktur-shift',
    },
];

const trialHighlights = [
    'Akses penuh selama 14 hari kalender',
    'Evaluasi alur data karyawan, absensi, cuti, dan portal',
    'Tanpa kewajiban kartu kredit saat mendaftar',
];

const standardFeatures = [
    'Manajemen data karyawan dan struktur organisasi',
    'Absensi web & mobile dengan validasi lokasi',
    'Pengaturan jadwal kerja dan roster shift',
    'Pengajuan cuti, izin, dan lembur',
    'Alur approval berjenjang sesuai peran',
    'Portal karyawan mandiri (HSS)',
    'Notifikasi dan pengumuman internal',
    'Laporan kehadiran dan rekap operasional',
];

const proFeatures = [
    'Seluruh fitur pada paket Standard',
    'Modul Penggajian (Payroll) dan slip gaji digital',
    'Perhitungan BPJS dan PPh 21',
    'Pengelolaan Kasbon dan Reimbursement',
    'Rekrutmen dan manajemen pelamar',
    'Evaluasi Performance karyawan',
    'Asset Management perusahaan',
    'Dukungan prioritas dan penyesuaian format laporan',
];

const faqs: FaqItemData[] = [
    {
        question: 'Apa saja yang bisa dicoba pada Free Trial 14 hari?',
        answer: 'Selama 14 hari, tim Anda dapat menguji alur utama Eduja mulai dari data karyawan, struktur organisasi, lokasi absensi, jadwal shift, pengajuan cuti, lembur, hingga portal karyawan mandiri.',
    },
    {
        question: 'Apa perbedaan utama paket Standard (Rp 7.900) dan Pro (Rp 9.900)?',
        answer: 'Paket Standard mencakup seluruh operasional HR inti, absensi, shift, cuti, lembur, dan portal karyawan. Paket Pro menambahkan modul Penggajian (Payroll), BPJS & PPh 21, Kasbon, Reimbursement, Rekrutmen, Performance, Asset Management, dan dukungan prioritas.',
    },
    {
        question: 'Apakah data karyawan lama bisa diimpor ke dalam Eduja?',
        answer: 'Bisa. Anda dapat mengimpor data karyawan dari berkas Excel, lalu meninjau dan memvalidasinya sebelum mulai digunakan untuk operasional harian.',
    },
    {
        question: 'Apakah mendukung absensi di lebih dari satu lokasi kantor atau cabang?',
        answer: 'Ya. Eduja mendukung multi-lokasi untuk kantor cabang maupun site sub-company, termasuk pengaturan radius per lokasi serta kebijakan WFA sesuai jadwal karyawan.',
    },
    {
        question: 'Bagaimana mekanisme pembayaran setelah masa trial selesai?',
        answer: 'Anda bebas memilih paket Standard atau Pro sesuai kebutuhan perusahaan. Tagihan dihitung berdasarkan jumlah karyawan aktif per bulan melalui invoice resmi.',
    },
];

function ProductWorkbench() {
    const [activeId, setActiveId] = useState<ProductArea['id']>('employees');
    const active =
        productAreas.find((area) => area.id === activeId) ?? productAreas[0];

    return (
        <div className="min-w-0">
            <div
                role="tablist"
                aria-label="Modul utama Eduja"
                className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[var(--landing-color-rule)]"
            >
                {productAreas.map((area) => {
                    const isActive = area.id === active.id;

                    return (
                        <button
                            key={area.id}
                            role="tab"
                            type="button"
                            id={`tab-${area.id}`}
                            aria-selected={isActive}
                            aria-controls={`panel-${area.id}`}
                            onClick={() => setActiveId(area.id)}
                            className={
                                isActive
                                    ? 'relative inline-flex min-h-12 items-center gap-2 border-b-2 border-[var(--landing-color-accent)] px-1 pb-3 text-sm font-semibold text-[var(--landing-color-accent)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]'
                                    : 'relative inline-flex min-h-12 items-center gap-2 border-b-2 border-transparent px-1 pb-3 text-sm font-medium text-[var(--landing-color-muted)] transition-colors hover:text-[var(--landing-color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]'
                            }
                        >
                            <area.icon
                                className="size-4 shrink-0"
                                aria-hidden="true"
                            />
                            <span className="whitespace-nowrap">
                                {area.label}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div
                role="tabpanel"
                id={`panel-${active.id}`}
                aria-labelledby={`tab-${active.id}`}
                className="mt-8 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12"
            >
                <div className="min-w-0">
                    <h3 className="max-w-2xl text-2xl leading-snug font-semibold tracking-[-0.02em] text-[var(--landing-color-ink)] sm:text-3xl">
                        {active.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--landing-color-ink-soft)]">
                        {active.description}
                    </p>

                    <ol className="mt-8 grid gap-x-8 gap-y-5 border-t border-[var(--landing-color-rule)] pt-7 sm:grid-cols-2">
                        {active.capabilities.map((item, idx) => (
                            <li
                                key={item}
                                className="flex items-start gap-3.5 text-sm leading-6 text-[var(--landing-color-ink)]"
                            >
                                <span className="mt-0.5 shrink-0 font-semibold tabular-nums text-[var(--landing-color-accent)]">
                                    {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="font-medium">{item}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <aside className="flex min-w-0 flex-col justify-between rounded-[var(--landing-radius-card)] bg-[#1b1033] p-7 text-white sm:p-8">
                    <div>
                        <div className="flex size-10 items-center justify-center rounded-[var(--landing-radius-control)] bg-white/10 text-[#c4b5fd]">
                            <active.icon
                                className="size-5"
                                aria-hidden="true"
                            />
                        </div>
                        <p className="mt-6 text-xs font-semibold tracking-[0.12em] text-[#c4b5fd] uppercase">
                            {active.outcomeLabel}
                        </p>
                        <p className="mt-3 text-base leading-7 text-white/90">
                            {active.outcomeDetail}
                        </p>
                    </div>
                    <div className="mt-8 border-t border-white/15 pt-5">
                        <Link
                            href="/features"
                            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                        >
                            Tinjau daftar fitur lengkap
                            <ChevronRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </Link>
                    </div>
                </aside>
            </div>
        </div>
    );
}

function FaqAccordionItem({ faq }: { faq: FaqItemData }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-t border-[var(--landing-color-rule)]">
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((current) => !current)}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold text-[var(--landing-color-ink)] transition-colors hover:text-[var(--landing-color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
            >
                <span className="min-w-0 [overflow-wrap:anywhere]">
                    {faq.question}
                </span>
                <ChevronDown
                    className={`size-5 shrink-0 text-[var(--landing-color-accent)] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                />
            </button>
            {open ? (
                <p className="max-w-2xl pb-6 text-sm leading-7 text-[var(--landing-color-ink-soft)] sm:text-base">
                    {faq.answer}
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
            name: 'Eduja HRIS',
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
                    {/* Hero: Asymmetric Executive Split on Crisp White */}
                    <section className="pt-28 pb-16 sm:pt-34 sm:pb-24 lg:pt-36">
                        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
                            <div className="min-w-0">
                                <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[var(--landing-color-accent)] uppercase">
                                    <span
                                        className="h-px w-6 bg-[var(--landing-color-accent)]"
                                        aria-hidden="true"
                                    />
                                    Platform HRIS Perusahaan Indonesia
                                </p>
                                <h1 className="mt-5 max-w-[16ch] text-4xl leading-[1.1] font-bold tracking-[-0.035em] [overflow-wrap:anywhere] text-[var(--landing-color-ink)] sm:text-5xl lg:text-[3.5rem]">
                                    Tata kelola SDM yang tertib dan terukur.
                                </h1>
                                <p className="mt-6 max-w-xl text-base leading-7 text-[var(--landing-color-ink-soft)] sm:text-lg sm:leading-8">
                                    Satukan data karyawan, absensi multi-lokasi,
                                    jadwal shift, alur approval, dan penggajian
                                    dalam satu sistem kerja untuk manajemen dan
                                    tim HR Anda.
                                </p>

                                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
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
                                        className={landingSecondaryActionClass}
                                    >
                                        Konsultasi via WhatsApp
                                    </a>
                                </div>

                                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--landing-color-rule)] pt-6 text-xs font-medium text-[var(--landing-color-muted)]">
                                    <span className="inline-flex items-center gap-2">
                                        <CalendarCheck2
                                            className="size-4 text-[var(--landing-color-accent)]"
                                            aria-hidden="true"
                                        />
                                        Free Trial 14 Hari
                                    </span>
                                    <span>Terdaftar PSE Kominfo</span>
                                    <span>Web, Android &amp; iOS</span>
                                </div>
                            </div>

                            <div className="min-w-0">
                                <div className="overflow-hidden rounded-[var(--landing-radius-panel)] border border-[#2d1a52] bg-[#1b1033] p-3 shadow-[var(--landing-shadow-panel)] sm:p-4">
                                    <div className="mb-3 flex items-center justify-between px-1.5 text-xs font-medium text-white/75">
                                        <span>Eduja HRIS Workspace</span>
                                        <span className="text-[#c4b5fd]">
                                            Preview Dashboard
                                        </span>
                                    </div>
                                    <div className="overflow-hidden rounded-[var(--landing-radius-control)] border border-white/10 bg-white">
                                        <img
                                            src="/humi-dashboard-preview.webp"
                                            width={2000}
                                            height={1250}
                                            alt="Tampilan dashboard manajemen SDM Eduja HRIS"
                                            className="aspect-[16/10] w-full object-cover object-top"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Corporate Value Band: Deep Purple Full-Bleed */}
                    <section className="bg-[#1b1033] py-14 text-white sm:py-16">
                        <div className="mx-auto grid max-w-7xl divide-y divide-white/15 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
                            {valuePillars.map((pillar, index) => (
                                <div
                                    key={pillar.title}
                                    className={`min-w-0 py-6 md:py-2 ${
                                        index === 0
                                            ? 'md:pr-8'
                                            : index === 1
                                              ? 'md:px-8'
                                              : 'md:pl-8'
                                    }`}
                                >
                                    <h2 className="text-base font-semibold text-white">
                                        {pillar.title}
                                    </h2>
                                    <p className="mt-2.5 text-sm leading-6 text-white/75">
                                        {pillar.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Interactive Product Workbench: Crisp White */}
                    <section id="product" className="py-20 sm:py-28">
                        <div className="mx-auto max-w-7xl px-5 sm:px-8">
                            <header className="grid gap-6 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end lg:gap-12">
                                <h2 className="max-w-xl text-3xl leading-tight font-bold tracking-[-0.03em] text-[var(--landing-color-ink)] sm:text-4xl">
                                    Empat pilar operasional dalam satu platform.
                                </h2>
                                <p className="max-w-lg text-base leading-7 text-[var(--landing-color-ink-soft)] lg:justify-self-end">
                                    Pilih modul di bawah untuk meninjau cakupan
                                    fitur dan bagaimana setiap data saling
                                    terhubung hingga proses penggajian.
                                </p>
                            </header>

                            <ProductWorkbench />
                        </div>
                    </section>

                    {/* Operational Workflow: Soft Lavender-White */}
                    <section
                        id="workflow"
                        className="border-y border-[var(--landing-color-rule)] bg-[var(--landing-color-surface-soft)] py-20 sm:py-24"
                    >
                        <div className="mx-auto max-w-7xl px-5 sm:px-8">
                            <header className="max-w-2xl pb-12 sm:pb-14">
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--landing-color-accent)] uppercase">
                                    Alur Kerja
                                </p>
                                <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.03em] text-[var(--landing-color-ink)] sm:text-4xl">
                                    Proses HR berurutan dari onboarding sampai
                                    slip gaji.
                                </h2>
                            </header>

                            <ol className="grid min-w-0 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                                {workflowStages.map((stage) => (
                                    <li
                                        key={stage.step}
                                        className="min-w-0 border-t-2 border-[var(--landing-color-accent)] pt-5"
                                    >
                                        <span className="text-xs font-bold tracking-[0.1em] tabular-nums text-[var(--landing-color-accent)] uppercase">
                                            Tahap {stage.step}
                                        </span>
                                        <h3 className="mt-3 text-base font-semibold text-[var(--landing-color-ink)]">
                                            {stage.title}
                                        </h3>
                                        <p className="mt-2.5 text-sm leading-6 text-[var(--landing-color-ink-soft)]">
                                            {stage.description}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>

                    {/* Industry Solutions: Asymmetric Editorial Rows on White */}
                    <section id="solutions" className="py-20 sm:py-28">
                        <div className="mx-auto grid max-w-7xl min-w-0 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
                            <header className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--landing-color-accent)] uppercase">
                                    Solusi Industri
                                </p>
                                <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.03em] text-[var(--landing-color-ink)] sm:text-4xl">
                                    Menyesuaikan karakter operasional tim Anda.
                                </h2>
                                <p className="mt-4 max-w-md text-base leading-7 text-[var(--landing-color-ink-soft)]">
                                    Setiap industri memiliki pola kerja dan
                                    pengawasan kehadiran yang berbeda. Pelajari
                                    penerapan Eduja sesuai sektor perusahaan
                                    Anda.
                                </p>
                            </header>

                            <div className="min-w-0 divide-y divide-[var(--landing-color-rule)] border-y border-[var(--landing-color-rule)]">
                                {industrySolutions.map((solution) => (
                                    <Link
                                        key={solution.href}
                                        href={solution.href}
                                        className="group flex min-w-0 flex-col gap-4 py-7 transition-colors hover:bg-[var(--landing-color-surface-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] sm:flex-row sm:items-start sm:justify-between sm:px-5"
                                    >
                                        <div className="flex min-w-0 items-start gap-4">
                                            <div className="flex size-11 shrink-0 items-center justify-center rounded-[var(--landing-radius-control)] border border-[var(--landing-color-rule)] bg-[var(--landing-color-surface)] text-[var(--landing-color-accent)]">
                                                <solution.icon
                                                    className="size-5"
                                                    aria-hidden="true"
                                                />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold text-[var(--landing-color-accent)]">
                                                    {solution.focus}
                                                </p>
                                                <h3 className="mt-1 text-xl font-semibold text-[var(--landing-color-ink)]">
                                                    {solution.title}
                                                </h3>
                                                <p className="mt-2 max-w-lg text-sm leading-6 text-[var(--landing-color-ink-soft)]">
                                                    {solution.description}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="inline-flex min-h-11 shrink-0 items-center gap-1 self-start text-sm font-semibold whitespace-nowrap text-[var(--landing-color-accent)] sm:mt-1">
                                            Pelajari
                                            <ChevronRight
                                                className="size-4 transition-transform group-hover:translate-x-0.5"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Pricing Section: ONLY Free Trial 14 Hari, Standard (Rp 7.900), Pro (Rp 9.900) */}
                    <section
                        id="pricing"
                        className="border-y border-[var(--landing-color-rule)] bg-[var(--landing-color-surface-soft)] py-20 sm:py-28"
                    >
                        <div className="mx-auto max-w-6xl px-5 sm:px-8">
                            <header className="mx-auto max-w-2xl text-center">
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--landing-color-accent)] uppercase">
                                    Harga Transparan
                                </p>
                                <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.03em] text-[var(--landing-color-ink)] sm:text-4xl">
                                    Dua paket sederhana, diawali trial 14 hari.
                                </h2>
                                <p className="mt-4 text-base leading-7 text-[var(--landing-color-ink-soft)]">
                                    Pilih cakupan modul sesuai kebutuhan
                                    perusahaan. Biaya dihitung per karyawan
                                    aktif setiap bulan.
                                </p>
                            </header>

                            {/* Free Trial 14 Hari Banner */}
                            <div className="mt-12 flex flex-col gap-6 rounded-[var(--landing-radius-card)] border border-[var(--landing-color-accent)]/25 bg-[var(--landing-color-surface)] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                        <h3 className="text-xl font-bold text-[var(--landing-color-ink)]">
                                            Free Trial 14 Hari
                                        </h3>
                                        <span className="text-sm font-semibold text-[var(--landing-color-accent)]">
                                            Rp 0
                                        </span>
                                    </div>
                                    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--landing-color-ink-soft)]">
                                        {trialHighlights.map((item) => (
                                            <li
                                                key={item}
                                                className="inline-flex items-center gap-2"
                                            >
                                                <Check
                                                    className="size-4 shrink-0 text-[var(--landing-color-accent)]"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <Link
                                    href={trialHref}
                                    className={`${landingSecondaryActionClass} shrink-0 border-[var(--landing-color-accent)] text-[var(--landing-color-accent)] hover:bg-[var(--landing-color-accent-soft)]`}
                                >
                                    {hasUser
                                        ? 'Buka Dashboard'
                                        : 'Aktifkan Trial 14 Hari'}
                                </Link>
                            </div>

                            {/* Paid Plans: Standard & Pro ONLY */}
                            <div className="mt-6 grid min-w-0 items-stretch gap-6 md:grid-cols-2">
                                {/* Standard */}
                                <article className="flex min-w-0 flex-col rounded-[var(--landing-radius-panel)] border border-[var(--landing-color-rule)] bg-[var(--landing-color-surface)] p-7 sm:p-9">
                                    <div className="border-b border-[var(--landing-color-rule)] pb-6">
                                        <h3 className="text-xl font-bold text-[var(--landing-color-ink)]">
                                            Standard
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-[var(--landing-color-ink-soft)]">
                                            Untuk perusahaan yang membutuhkan
                                            administrasi SDM, absensi, jadwal,
                                            dan persetujuan terstruktur.
                                        </p>
                                        <div className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
                                            <span className="text-4xl font-bold tracking-[-0.03em] tabular-nums text-[var(--landing-color-ink)]">
                                                {idr.format(PRICE_STANDARD)}
                                            </span>
                                            <span className="text-sm font-medium text-[var(--landing-color-muted)]">
                                                /karyawan/bulan
                                            </span>
                                        </div>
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
                                        className={`${landingSecondaryActionClass} mt-8 w-full`}
                                    >
                                        Pilih Paket Standard
                                    </Link>
                                </article>

                                {/* Pro */}
                                <article className="flex min-w-0 flex-col rounded-[var(--landing-radius-panel)] border border-[#2d1a52] bg-[#1b1033] p-7 text-white shadow-[var(--landing-shadow-panel)] sm:p-9">
                                    <div className="border-b border-white/15 pb-6">
                                        <div className="flex items-center justify-between gap-3">
                                            <h3 className="text-xl font-bold text-white">
                                                Pro
                                            </h3>
                                            <span className="text-xs font-semibold tracking-[0.08em] text-[#c4b5fd] uppercase">
                                                Paket Lengkap
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm leading-6 text-white/80">
                                            Untuk perusahaan yang membutuhkan
                                            HRIS menyeluruh dari operasional
                                            harian hingga penggajian dan
                                            manajemen talenta.
                                        </p>
                                        <div className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
                                            <span className="text-4xl font-bold tracking-[-0.03em] tabular-nums text-white">
                                                {idr.format(PRICE_PRO)}
                                            </span>
                                            <span className="text-sm font-medium text-white/75">
                                                /karyawan/bulan
                                            </span>
                                        </div>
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
                                        className="mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-[var(--landing-radius-control)] bg-white px-5 py-2.5 text-sm font-semibold text-[#1b1033] transition-colors hover:bg-[#f2ecfa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                    >
                                        Pilih Paket Pro
                                    </Link>
                                </article>
                            </div>

                            <p className="mt-8 text-center text-xs leading-6 text-[var(--landing-color-muted)]">
                                Harga belum termasuk PPN. Pembayaran melalui
                                transfer bank dan invoice resmi diterbitkan
                                setelah konfirmasi paket.
                            </p>
                        </div>
                    </section>

                    {/* FAQ Section: Crisp White */}
                    <section id="faq" className="py-20 sm:py-28">
                        <div className="mx-auto grid max-w-7xl min-w-0 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-20">
                            <header className="min-w-0">
                                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--landing-color-accent)] uppercase">
                                    Tanya Jawab
                                </p>
                                <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.03em] text-[var(--landing-color-ink)] sm:text-4xl">
                                    Informasi penting sebelum memulai.
                                </h2>
                                <p className="mt-4 max-w-md text-base leading-7 text-[var(--landing-color-ink-soft)]">
                                    Masih ada pertanyaan khusus seputar struktur
                                    tim atau migrasi data?
                                </p>
                                <a
                                    href={WHATSAPP_CONTACT_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--landing-color-accent)] underline decoration-[var(--landing-color-accent)]/35 underline-offset-4 transition-colors hover:decoration-[var(--landing-color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)]"
                                >
                                    Diskusikan bersama tim Eduja
                                </a>
                            </header>

                            <div className="min-w-0 border-b border-[var(--landing-color-rule)]">
                                {faqs.map((faq) => (
                                    <FaqAccordionItem key={faq.question} faq={faq} />
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Closing Corporate CTA */}
                    <section className="pb-20 sm:pb-28">
                        <div className="mx-auto max-w-7xl px-5 sm:px-8">
                            <div className="flex flex-col gap-8 rounded-[var(--landing-radius-panel)] bg-[#3b126e] px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
                                <div className="max-w-2xl">
                                    <h2 className="text-3xl leading-tight font-bold tracking-[-0.03em] text-white sm:text-4xl">
                                        Bangun operasional HR yang siap
                                        mengikuti pertumbuhan perusahaan.
                                    </h2>
                                    <p className="mt-4 text-base leading-7 text-white/80">
                                        Mulai evaluasi dengan Free Trial 14 Hari
                                        tanpa biaya, lalu lanjutkan dengan paket
                                        Standard atau Pro.
                                    </p>
                                </div>
                                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                                    <Link
                                        href={trialHref}
                                        className="inline-flex min-h-11 items-center justify-center rounded-[var(--landing-radius-control)] bg-white px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-[#1b1033] transition-colors hover:bg-[#f2ecfa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                    >
                                        {trialLabel}
                                    </Link>
                                    <a
                                        href={WHATSAPP_CONTACT_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center justify-center rounded-[var(--landing-radius-control)] border border-white/30 px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                                    >
                                        Hubungi Sales
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                <LandingFooter hasUser={hasUser} trialHref={trialHref} />

                <a
                    href={WHATSAPP_CONTACT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Hubungi Eduja via WhatsApp"
                    className="fixed right-4 bottom-4 z-[var(--landing-z-sticky)] inline-flex size-12 items-center justify-center rounded-full border border-[var(--landing-color-rule)] bg-[var(--landing-color-surface)] shadow-[var(--landing-shadow-float)] transition-colors hover:border-[var(--landing-color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--landing-color-focus)] sm:right-6 sm:bottom-6 sm:size-14"
                >
                    <img
                        src="/icons/whatsapp.webp"
                        alt=""
                        width={56}
                        height={56}
                        className="size-11 object-contain sm:size-12"
                    />
                </a>
            </div>
        </>
    );
}
