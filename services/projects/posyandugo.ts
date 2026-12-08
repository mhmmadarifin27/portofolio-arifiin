import { ProjectItem } from "@/common/types/projects";

export const posyanduGoProject: ProjectItem = {
  id: 2,
  title: "PosyanduGo — Multi-Tenant Health SaaS & SAW DSS",
  title_id: "PosyanduGo — SaaS Posyandu Multi-Tenant & SPK Gizi SAW",
  slug: "posyandugo-saas-spk-gizi",
  category: "SaaS / HealthTech",
  role: "Full-Stack Developer & System Architect",
  role_id: "Full-Stack Developer & Arsitek Sistem",
  year: "2026",
  description:
    "A multi-tenant web SaaS platform for end-to-end community health post (Posyandu) digitization—featuring automated WHO 2006 e-KMS growth tracking, maternal & elderly screenings, and official reporting—integrated with a Simple Additive Weighting (SAW) Decision Support System for objective nutrition aid prioritization.",
  description_id:
    "Platform SaaS multi-tenant berbasis web untuk digitalisasi layanan Posyandu terpadu (e-KMS digital standar WHO, skrining Ibu Hamil/Menyusui & Lansia PTM, serta pelaporan resmi), dilengkapi Sistem Pendukung Keputusan metode Simple Additive Weighting (SAW) guna menentukan prioritas penerima Menu Bergizi Gratis (MBG) secara objektif.",
  image: "/images/projects/posyandugo/00-cover-posyandugo-1200x675.png",
  link_demo: "https://posyandugo.vercel.app",
  link_github: "https://github.com/mhmmadarifin27/Posyandu-melati",
  stacks: [
    "Next.js",
    "React.js",
    "TypeScript",
    "TailwindCSS",
    "Supabase",
    "PostgreSql",
    "Framer Motion",
  ],
  highlights: [
    "WHO Anthro 2006 Z-Score & Digital e-KMS Curves",
    "Deterministic 5-Criteria SAW Nutrition DSS Engine",
    "Strict 14-Table Multi-Tenant PostgreSQL RLS",
  ],
  highlights_id: [
    "Kalkulasi Z-Score WHO 2006 & Kurva e-KMS Digital",
    "Mesin SPK Gizi Metode SAW 5 Kriteria (Presisi 4 Desimal)",
    "Isolasi Multi-Tenant 14 Tabel PostgreSQL RLS (Anti-IDOR)",
  ],
  gallery: [
    {
      src: "/images/projects/posyandugo/00-cover-posyandugo-1200x675.png",
      title: "PosyanduGo Multi-Screen Showcase",
      title_id: "Tampilan Utama Multi-Layar PosyanduGo",
      caption:
        "Desktop and mobile dashboard overview representing unified Posyandu operational management and nutrition analytics.",
      caption_id:
        "Ringkasan antarmuka desktop dan mobile yang menampilkan manajemen operasional Posyandu dan analitik gizi terpadu.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandugo/01-landing-hero-desktop.png",
      title: "Interactive Bilingual Landing Hero",
      title_id: "Landing Page Interaktif Dwibahasa",
      caption:
        "Public landing page featuring Framer Motion scroll-driven transitions and live mobile dashboard preview.",
      caption_id:
        "Halaman publik dengan transisi scroll-driven Framer Motion dan pratinjau langsung dashboard versi mobile.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandugo/02-dashboard-admin-desktop.png",
      title: "Posyandu Admin Dashboard",
      title_id: "Dashboard Admin Posyandu",
      caption:
        "Real-time KPI cards tracking toddler attendance, healthy weight gain (N), sweeping targets, and MBG meal distribution.",
      caption_id:
        "Kartu KPI real-time untuk memantau kehadiran balita, kenaikan berat badan (N), sweeping, dan distribusi paket MBG.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandugo/03-ekms-who-desktop.png",
      title: "Digital e-KMS & WHO Z-Score Chart",
      title_id: "Kurva e-KMS Digital Standar WHO",
      caption:
        "Automated Z-Score (WAZ, HAZ, WHZ) computation using WHO Anthro 2006 LMS parameters with interactive Recharts growth curves.",
      caption_id:
        "Perhitungan otomatis Z-Score (BB/U, TB/U, BB/TB) berbasis parameter LMS WHO 2006 lengkap dengan kurva pertumbuhan Recharts.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandugo/04-spk-saw-mbg-desktop.png",
      title: "SAW Decision Support System (MBG)",
      title_id: "SPK Rekomendasi Menu MBG (Metode SAW)",
      caption:
        "Transparent multi-criteria SAW ranking engine displaying weighted criteria, normalized matrices, and objective beneficiary priority scores.",
      caption_id:
        "Mesin perankingan SAW multi-kriteria transparan menampilkan bobot kriteria, matriks normalisasi, dan skor prioritas penerima.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandugo/05-super-admin-supervisi-desktop.png",
      title: "Puskesmas Super Admin Supervision",
      title_id: "Portal Super Admin Puskesmas Pembina",
      caption:
        "Multi-tenant supervision portal enabling Puskesmas supervisors to approve new Posyandu registrations and audit cross-unit nutrition status.",
      caption_id:
        "Portal supervisi multi-tenant bagi Puskesmas untuk menyetujui pendaftaran unit baru dan memantau status gizi lintas wilayah.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandugo/06-mobile-dashboard.png",
      title: "Mobile Dashboard for Field Cadres",
      title_id: "Dashboard Mobile untuk Kader Lapangan",
      caption:
        "Smartphone-optimized layout built for Posyandu cadres operating directly at community health sessions.",
      caption_id:
        "Tampilan responsif khusus smartphone untuk mendukung operasional kader secara langsung saat jadwal Posyandu.",
      device: "mobile",
    },
    {
      src: "/images/projects/posyandugo/07-mobile-spk-saw.png",
      title: "Mobile SAW Nutrition Ranking View",
      title_id: "Tampilan Mobile SPK SAW MBG",
      caption:
        "Accessible priority ranking and MBG distribution workflow seamlessly adapted for mobile screens.",
      caption_id:
        "Alur pemeringkatan prioritas gizi dan distribusi bantuan MBG yang mudah diakses lewat layar ponsel.",
      device: "mobile",
    },
  ],
  content: `## Overview

Community health posts (**Posyandu**) in Indonesia traditionally rely on physical register books and manual growth chart plotting. This paper-based workflow frequently causes lost medical histories, delayed early detection of stunting or *Weight Faltering (2T)*, tedious monthly recapitulations for supervising clinics (Puskesmas), and subjective targeting when distributing Free Nutritious Meal (**MBG**) aid.

**PosyanduGo** solves this as a **multi-tenant web SaaS platform** connecting supervising Puskesmas units with multiple Posyandu branches inside one cloud workspace. Beyond digitizing full life-cycle health records (Toddlers, Pregnant & Breastfeeding Mothers, and Elderly), it integrates a **Simple Additive Weighting (SAW)** Decision Support System to prioritize nutrition aid recipients objectively and transparently.

## Key Features

- **WHO 2006 Toddler Anthropometry & Digital e-KMS:** Monthly weighing logs automatically compute Z-Scores (\`BB/U\`, \`TB/U\`, \`BB/TB\`) using WHO Anthro 2006 LMS tables, evaluate Minimum Weight Gain (KBM), flag *Weight Faltering (2T)* / *BGM* early, and plot interactive Recharts growth curves.
- **SAW Decision Support System for MBG Aid Priority:** Pure TypeScript MCDM engine evaluating candidates across 5 weighted benefit criteria (*C1 Nutrition Deficit 30%*, *C2 Growth/Breastfeeding Trend 25%*, *C3 Complications & Anemia 20%*, *C4 Economic Status/DTKS 15%*, *C5 Physical Complaints 10%*), complete with full transparency modals for Decision Matrix (\`X\`), Normalization (\`R\`), Weighted Matrix (\`W × R\`), and Preference Scores (\`Vi\`).
- **Maternal & Elderly (NCD) Health Screening:** Automated Chronic Energy Deficiency (KEK, \`LiLA < 23.5 cm\`) and Anemia (\`Hb < 11 g/dL\`) screening for pregnant mothers, exclusive breastfeeding & postpartum tracking, plus BMI, Hypertension, and Diabetes/Cholesterol monitoring for elderly citizens.
- **Official Custom-Letterhead PDF Reports & Excel Export:** Each Posyandu tenant customizes its institutional letterhead (logo, clinic name, address, signatories) to print A4 monthly reports and export datasets directly to \`.xlsx\` via SheetJS.
- **Self-Service Multi-Tenant Onboarding & Puskesmas Supervision:** New Posyandu units self-register at \`/daftar\`, while Puskesmas Super Admins atomically approve tenants, audit cross-region nutrition metrics, review SAW results, and manage public landing CMS schedules/galleries.

## Architecture / Tech Highlights

- **Strict Multi-Tenant Data Isolation (PostgreSQL RLS):** 14 relational Supabase PostgreSQL tables protected by \`posyandu_id\` Row Level Security policies—guaranteeing strict Anti-IDOR isolation across tenants.
- **Server-Side RBAC & Signed HttpOnly Sessions:** Combines Supabase Auth with authoritative server-verified profile lookup and **HMAC-SHA256** signed \`HttpOnly\` session cookies enforced via Next.js 16 Server Proxy (\`proxy.ts\`).
- **Zero-Flicker Persistent Shell & Parallel Sync:** Combines persistent portal layouts, 22/23 statically prerendered routes, and \`Promise.all\` parallel cloud sync with in-flight deduplication for instant navigation.
- **Deterministic Clinical & MCDM Engines:** Both the WHO Z-Score calculator and SAW ranking engine are validated to 4-decimal precision (\`0.0000\` deviation against manual spreadsheet audits).

## Impact / Use Case

- **Primary Users:** Posyandu Admins (cadres & village midwives) running day-to-day neighborhood checkups, and Puskesmas Super Admins supervising cross-region public nutrition.
- **Real Impact:** Eliminates fragile physical registers, reduces growth analysis and stunting risk alerts to seconds, ensures fair data-driven MBG nutrition aid distribution, and shrinks monthly clinic reporting from days to a single click.`,
  content_id: `## Ringkasan Proyek

Operasional Pos Pelayanan Terpadu (**Posyandu**) di tingkat masyarakat umumnya masih mengandalkan buku register fisik dan plot Kartu Menuju Sehat (KMS) secara manual. Pendekatan konvensional ini rentan menyebabkan kehilangan arsip kesehatan, keterlambatan deteksi dini stunting maupun *Weight Faltering (2T)*, lamanya rekapitulasi bulanan ke Puskesmas, serta ketidaktepatan sasaran penyaluran bantuan Makanan Bergizi Gratis (**MBG**).

**PosyanduGo** hadir sebagai platform **Software as a Service (SaaS) multi-tenant** berbasis web yang menghubungkan Puskesmas Pembina dengan banyak unit Posyandu dalam satu sistem awan terpusat. Selain mendigitalisasi pencatatan seluruh siklus hidup warga (Balita, Ibu Hamil, Ibu Menyusui, hingga Lansia), sistem ini mengintegrasikan **Sistem Pendukung Keputusan (SPK) metode Simple Additive Weighting (SAW)** untuk merangking prioritas penerima intervensi gizi secara objektif dan transparan.

## Fitur Utama

- **Antropometri Balita & Kurva e-KMS Digital Standar WHO 2006:** Pencatatan penimbangan bulanan otomatis menghitung Z-Score (\`BB/U\`, \`TB/U\`, \`BB/TB\`) berbasis parameter LMS WHO Anthro 2006, mengevaluasi Kenaikan Berat Minimal (KBM), mendeteksi sinyal dini *Weight Faltering (2T)* & \`BGM\`, serta memplot grafik kurva pertumbuhan interaktif dengan Recharts.
- **Sistem Pendukung Keputusan (SPK) Menu MBG — Metode SAW:** Mesin perankingan multi-kriteria mengevaluasi seluruh kandidat sasaran memakai 5 kriteria *Benefit* berbobot (\`C1 Defisit Gizi 30%\`, \`C2 Tren Pertumbuhan/ASI 25%\`, \`C3 Komplikasi & Anemia 20%\`, \`C4 Ekonomi DTKS 15%\`, \`C5 Keluhan Fisik 10%\`), lengkap dengan modal transparansi Matriks Keputusan (\`X\`), Normalisasi (\`R\`), Matriks Terbobot (\`W × R\`), dan Skor Preferensi (\`Vi\`).
- **Skrining Terpadu Ibu Hamil, Ibu Menyusui & Lansia (PTM):** Deteksi otomatis risiko KEK (\`LiLA < 23,5 cm\`) dan Anemia (\`Hb < 11 g/dL\`) pada Ibu Hamil, pemantauan ASI Eksklusif & Vitamin A nifas, serta kalkulasi IMT, klasifikasi Hipertensi, dan Diabetes/Kolesterol untuk Posyandu Lansia.
- **Laporan Bulanan Resmi Berkop Surat Kustom & Ekspor Excel:** Setiap unit Posyandu dapat mengatur kop surat instansi sendiri, mencetak dokumen rekapitulasi A4 siap PDF, serta mengekspor seluruh dataset ke spreadsheet \`.xlsx\` menggunakan SheetJS.
- **Pendaftaran Mandiri Multi-Tenant & Portal Supervisi Puskesmas:** Unit Posyandu baru mendaftar mandiri di \`/daftar\`, lalu Super Admin Puskesmas memverifikasi & menyetujui tenant secara atomik, memantau status gizi lintas wilayah, mengaudit hasil SPK SAW, serta mengelola CMS galeri & jadwal publik.

## Arsitektur & Sorotan Teknis

- **Isolasi Multi-Tenant Ketat (PostgreSQL RLS):** 14 tabel relasional di Supabase PostgreSQL diamankan dengan kebijakan *Row Level Security* berbasis \`posyandu_id\` sehingga Admin Posyandu tidak dapat mengakses data unit lain (*Anti-IDOR*).
- **Server-Side RBAC & Signed HttpOnly Session:** Menggabungkan Supabase Auth dengan verifikasi profil otoritatif sisi server dan cookie sesi \`HttpOnly\` bertanda tangan **HMAC-SHA256**, dijaga pada level server oleh Next.js 16 Server Proxy (\`proxy.ts\`).
- **Zero-Flicker Portal & Parallel Cloud Sync:** Arsitektur *persistent shell* dipadukan dengan 22/23 rute *static prerendering* dan sinkronisasi paralel \`Promise.all\` (dilengkapi *in-flight deduplication*) untuk navigasi instan tanpa kedipan.
- **Mesin Klinis & MCDM Deterministik:** Modul WHO Z-Score dan mesin SAW ditulis dalam TypeScript murni yang tervalidasi presisi 4 angka di belakang koma (\`0,0000\` selisih terhadap audit spreadsheet manual).

## Dampak & Manfaat Nyata

- **Pengguna Utama:** Admin Posyandu (Kader & Bidan Desa) untuk layanan harian tingkat RW/Kelurahan, serta Super Admin (UPTD Puskesmas Pembina) untuk supervisi gizi lintas wilayah.
- **Manfaat Nyata:** Menghapus ketergantungan buku register fisik, mempercepat analisis gizi balita dan deteksi dini 2T/stunting dalam hitungan detik, menjamin penyaluran bantuan MBG yang objektif, serta memangkas pembuatan laporan bulanan dari hitungan hari menjadi sekali klik.`,
  is_show: true,
  is_featured: true,
};
