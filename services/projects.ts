import { ProjectItem } from "@/common/types/projects";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 1,
    title: "PT Food Quality Certification — HACCP Portal",
    title_id: "PT Food Quality Certification — Portal Sertifikasi HACCP",
    slug: "food-quality-certification-haccp",
    category: "Web Platform",
    role: "Full-Stack Developer",
    role_id: "Full-Stack Developer",
    year: "2026",
    description:
      "Official web platform and HACCP food safety certification management portal compliant with SNI CXC 1:1969 for PT Food Quality Certification. Features bilingual (ID/EN) institutional showcase, ticketed online certification applications, high-capacity pre-audit document uploads, impartiality complaints & appeals channel, and a secured admin dashboard.",
    description_id:
      "Platform web resmi dan sistem manajemen layanan sertifikasi keamanan pangan HACCP berbasis standar SNI CXC 1:1969 untuk PT Food Quality Certification. Mencakup profil lembaga dwibahasa (ID/EN), pendaftaran sertifikasi online bertiket otomatis, portal unggah berkas pra-audit berkapasitas besar, kanal keluhan & banding, serta dashboard admin terproteksi.",
    image:
      "/images/projects/food-quality-certification/01-cover-landing-desktop-16x9.png",
    link_demo: "https://www.foodqualitycertification.id",
    link_github: "https://github.com/mhmmadarifin27/fqhaccpcertification-web",
    stacks: [
      "Next.js",
      "React.js",
      "TypeScript",
      "TailwindCSS",
      "Supabase",
      "PostgreSql",
    ],
    highlights: [
      "SNI CXC 1:1969 HACCP Workflow & Auto-Ticketing",
      "HMAC-SHA256 HttpOnly Admin Session Security",
      "Hybrid Supabase + IndexedDB 25 MB Audit Uploads",
    ],
    highlights_id: [
      "Alur Sertifikasi SNI CXC 1:1969 & Tiket Otomatis",
      "Keamanan Admin Cookie HttpOnly HMAC-SHA256",
      "Unggah Berkas Pra-Audit hingga 25 MB (Supabase + IndexedDB)",
    ],
    gallery: [
      {
        src: "/images/projects/food-quality-certification/01-cover-landing-desktop-16x9.png",
        title: "Institutional Landing Page",
        title_id: "Beranda Resmi Lembaga",
        caption:
          "Hero section, institutional trust bar, bilingual switcher (ID/EN), and primary HACCP certification navigation.",
        caption_id:
          "Bagian hero, bar kepercayaan lembaga, pengalih bahasa (ID/EN), serta navigasi utama layanan sertifikasi HACCP.",
        device: "desktop",
      },
      {
        src: "/images/projects/food-quality-certification/02-alur-sertifikasi-desktop.png",
        title: "7-Stage Certification Flowchart",
        title_id: "Alur Sertifikasi 7 Tahap",
        caption:
          "Interactive high-resolution SOP diagram mapping every step from application to HACCP certificate issuance.",
        caption_id:
          "Diagram SOP resolusi tinggi yang memetakan seluruh tahapan dari pendaftaran hingga penerbitan sertifikat HACCP.",
        device: "desktop",
      },
      {
        src: "/images/projects/food-quality-certification/03-pendaftaran-haccp-desktop.png",
        title: "Pre-Audit Portal & Document Upload",
        title_id: "Portal Pra-Audit & Unggah Berkas",
        caption:
          "SNI CXC 1:1969 document guide, official .docx template downloads, auto-fill applicant lookup, and 25 MB upload ticketing.",
        caption_id:
          "Panduan dokumen SNI CXC 1:1969, unduhan template resmi .docx, pencarian data pemohon otomatis, dan tiket berkas hingga 25 MB.",
        device: "desktop",
      },
      {
        src: "/images/projects/food-quality-certification/04-keluhan-banding-desktop.png",
        title: "Impartiality Complaints & Appeals Channel",
        title_id: "Kanal Resmi Keluhan & Banding",
        caption:
          "Dedicated transparency channel for submitting service complaints or certification appeals with supporting evidence and tracking tickets.",
        caption_id:
          "Saluran transparansi khusus untuk mengajukan keluhan layanan maupun banding keputusan sertifikasi lengkap dengan bukti dan nomor tiket.",
        device: "desktop",
      },
      {
        src: "/images/projects/food-quality-certification/05-tim-auditor-desktop.png",
        title: "Expert & Auditor Directory",
        title_id: "Tim Expert & Auditor",
        caption:
          "Showcase of 14 institutional experts and food safety auditors with interactive detailed CV modal views.",
        caption_id:
          "Profil 14 personel ahli dan auditor keamanan pangan dilengkapi tampilan modal detail pengalaman dan kompetensi.",
        device: "desktop",
      },
      {
        src: "/images/projects/food-quality-certification/06-admin-portal-desktop.png",
        title: "Protected Admin Portal",
        title_id: "Portal Login & Dashboard Admin",
        caption:
          "Server-verified HMAC-SHA256 login gateway protecting 5 management modules: applications, audit files, appeals, staff, and gallery.",
        caption_id:
          "Gerbang login terproteksi HMAC-SHA256 untuk mengelola 5 modul: permohonan, berkas audit, keluhan/banding, tim auditor, dan galeri.",
        device: "desktop",
      },
      {
        src: "/images/projects/food-quality-certification/07-landing-mobile.png",
        title: "Responsive Mobile Experience",
        title_id: "Tampilan Responsif Mobile",
        caption:
          "Adaptive smartphone interface ensuring seamless certification inquiries and WhatsApp consultation on mobile devices.",
        caption_id:
          "Antarmuka mobile yang adaptif untuk memudahkan pencarian informasi sertifikasi dan konsultasi WhatsApp lewat smartphone.",
        device: "mobile",
      },
    ],
    content: `## Overview

Food processing businesses and catering providers in Indonesia require a transparent, well-documented, and accessible **HACCP (Hazard Analysis and Critical Control Point)** certification process compliant with **SNI CXC 1:1969**. Previously, applications, pre-audit GHP/GMP & HACCP Plan document collection, auditor directories, and client appeals were handled manually across disconnected emails and messages.

This project was built as the **official web platform and digital certification management portal** for **PT Food Quality Certification**—unifying institutional branding, a 7-stage certification guide, online ticketed registration, high-capacity pre-audit document submission, an impartiality channel, and a multi-module administrator dashboard in a single fast, SEO-ready Next.js application.

## Key Features

- **Bilingual Institutional Showcase & SEO-Ready Pages (ID / EN):** Complete company profile (*About Us*, *Vision & Mission*, HD *Organization Structure* lightbox, *14 Expert & Auditor* directory with detail modals, *Impartiality Commitment*), 7-stage SOP certification guide, interactive FAQ, filterable gallery, and office map with instant language switching.
- **Online Certification Registration & Official Templates:** Supports 4 food industry scope categories (*Bakery Products*, *Salt/Spices/Sauces/Protein*, *Special Nutrition Processed Food*, and *Catering / Food Service / SPPG*) with automatic registration tickets (\`HACCP-2026-XXXX\`) and direct official \`.docx\` template downloads.
- **Pre-Audit Registration & HACCP Document Portal:** Applicants can auto-fill biodata using their registered email or PIC WhatsApp number, inspect Part 1 (GHP/GMP) & Part 2 (HACCP Plan & 7 Principles) checklists, and upload \`.pdf\`, \`.docx\`, or \`.zip\` audit files up to **25 MB** with auto-generated tracking tickets (\`DOC-2026-XXXX\`).
- **Impartiality Complaints & Appeals Channel:** Dedicated online form for submitting service complaints or appeals against certification decisions with supporting attachments (up to 10 MB) and instant ticket issuance (\`KEL-...\` / \`BND-...\`).
- **Protected Multi-Module Admin Dashboard:** Centralized \`/admin\` panel covering 5 modules: **Certification Applications**, **HACCP Audit Documents** (inline PDF preview & download), **Complaints & Appeals** (review status, internal notes, quick WhatsApp/Email follow-up), **Auditor & Staff CRUD**, and **Photo Gallery Management**.

## Architecture / Tech Highlights

- **Server-Side HMAC-SHA256 Admin Authentication:** Uses cryptographically signed **HMAC-SHA256** tokens verified via \`crypto.timingSafeEqual\` and stored inside 8-hour \`HttpOnly\`, \`SameSite=Lax\`, \`Secure\` session cookies (\`/api/admin/login\`, \`/api/admin/session\`, \`/api/admin/logout\`).
- **Hybrid Persistence Architecture:** Powered by **Supabase (PostgreSQL)** as the single source of truth, backed by graceful fallback storage and **IndexedDB** specifically engineered for large binary audit payloads (>25 MB) beyond standard \`localStorage\` limits.
- **Performance & Technical SEO:** Next.js 16 App Router with below-the-fold \`next/dynamic\` code splitting, client-side photo compression prior to upload, OpenGraph metadata, dynamic \`sitemap.ts\`, \`robots.ts\`, \`manifest.ts\`, and a Vercel serverless Supabase \`/api/keepalive\` endpoint.

## Impact / Use Case

- **Target Users:** Food businesses (SMEs, factories, catering/SPPG operators) applying for HACCP certification, alongside PT Food Quality Certification's internal operations, quality managers, and auditors.
- **Real Impact:** Streamlines initial certification administration via ticketed online forms and standardized templates, elevates institutional credibility through full auditor & process transparency, and empowers internal staff to manage website content autonomously.`,
    content_id: `## Ringkasan Proyek

Industri pengolahan pangan dan jasa boga di Indonesia membutuhkan proses sertifikasi **HACCP (Hazard Analysis and Critical Control Point)** berbasis **SNI CXC 1:1969** yang transparan, terdokumentasi rapi, dan mudah diakses oleh pelaku usaha skala UMKM hingga industri besar. Sebelumnya, pengajuan permohonan sertifikasi, pengumpulan berkas pra-audit (GHP/GMP & HACCP Plan), serta pengelolaan data auditor dan keluhan klien masih berjalan manual melalui email atau pesan terpisah.

Proyek ini dibangun sebagai **portal web resmi dan sistem manajemen sertifikasi digital** bagi **PT Food Quality Certification**. Aplikasi ini menyatukan profil kelembagaan, panduan alur sertifikasi, pendaftaran sertifikasi online, pengunggahan dokumen pra-audit, kanal pengaduan/banding, serta panel administrator dalam satu platform web modern yang cepat, responsif, dan ramah SEO.

## Fitur Utama

- **Profil Lembaga Dwibahasa (ID / EN) & SEO-Ready:** Halaman beranda, profil lembaga (*Tentang Kami*, *Visi & Misi*, *Struktur Organisasi* dengan lightbox HD, *Tim Expert & Auditor* 14 personel dengan modal CV detail, *Komitmen Independensi*), *Alur Sertifikasi 7 Tahap*, FAQ interaktif, galeri dokumentasi terfilter, dan peta lokasi kantor dengan pergantian bahasa instan.
- **Pendaftaran Sertifikasi Online & Unduhan Template Resmi:** Mencakup 4 sektor ruang lingkup industri pangan (*Produk Bakeri*, *Garam/Rempah/Saus/Protein*, *Pangan Olahan Gizi Khusus*, dan *Jasa Boga / Pelayanan Pangan / SPPG*), dilengkapi generator nomor tiket registrasi otomatis (\`HACCP-2026-XXXX\`) serta unduhan langsung template Word (\`.docx\`) resmi.
- **Portal Pra-Audit & Unggah Berkas HACCP (SNI CXC 1:1969):** Pemohon dapat mencari data pendaftaran memakai email/WhatsApp PIC untuk pengisian otomatis, membaca panduan Bagian 1 (GHP/GMP) & Bagian 2 (Rencana HACCP & 7 Prinsip), lalu mengunggah berkas audit (\`.pdf\`, \`.docx\`, \`.zip\` hingga **25 MB**) dengan tiket dokumen otomatis (\`DOC-2026-XXXX\`).
- **Kanal Resmi Keluhan & Banding (Impartiality Channel):** Halaman khusus bagi klien atau pemohon untuk mengajukan keluhan layanan/audit maupun banding keputusan sertifikasi lengkap dengan lampiran bukti pendukung (maks. 10 MB) dan penerbitan tiket pelacakan (\`KEL-...\` / \`BND-...\`).
- **Dashboard Admin Terproteksi (5 Modul Manajemen):** Panel \`/admin\` terpusat untuk memantau statistik dan mengelola **Permohonan Sertifikasi**, **Berkas Audit HACCP** (preview inline PDF & unduh), **Keluhan & Banding** (catatan internal & tindak lanjut WhatsApp/Email), **CRUD Tim Auditor**, serta **Galeri Foto**.

## Arsitektur & Sorotan Teknis

- **Autentikasi Admin HMAC-SHA256 Sisi Server:** Menggunakan signed token **HMAC-SHA256** dengan verifikasi *timing-safe* (\`crypto.timingSafeEqual\`) yang disimpan di cookie \`HttpOnly\`, \`SameSite=Lax\`, \`Secure\` berdurasi 8 jam melalui endpoint \`/api/admin/login\`, \`/api/admin/session\`, dan \`/api/admin/logout\`.
- **Arsitektur Persistensi Hibrida:** Menggunakan **Supabase (PostgreSQL)** sebagai *single source of truth*, dilengkapi mekanisme *graceful fallback* serta **IndexedDB** khusus untuk menyimpan payload file biner besar (>25 MB) tanpa terkendala batas kuota \`localStorage\`.
- **Optimasi Performa & Technical SEO:** Memanfaatkan Next.js 16 App Router, *code splitting* via \`next/dynamic\`, kompresi foto sisi klien sebelum unggah, metadata OpenGraph, \`sitemap.ts\`, \`robots.ts\`, \`manifest.ts\`, dan endpoint \`/api/keepalive\` di Vercel.

## Dampak & Manfaat Nyata

- **Target Pengguna:** Pelaku usaha & industri pangan (UMKM, pabrik pangan, katering/SPPG) serta tim operasional, manajer mutu, dan auditor PT Food Quality Certification.
- **Manfaat Nyata:** Memangkas proses administrasi awal sertifikasi lewat formulir online bertiket, meningkatkan kredibilitas kelembagaan melalui transparansi 14 auditor dan alur visual SOP, serta memudahkan tim internal mengelola konten dan data pemohon secara mandiri.`,
    is_show: true,
    is_featured: true,
  },
  {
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
  },
  {
    id: 3,
    title: "PayoCatet — Personal Finance & Offline OCR App",
    title_id: "PayoCatet — Pencatat Keuangan & Scan Nota Offline",
    slug: "payocatet",
    category: "Mobile App",
    role: "Mobile & Full-Stack Developer",
    role_id: "Mobile & Full-Stack Developer",
    year: "2026",
    description:
      "A cross-platform personal finance mobile app built with Flutter and Supabase to record daily income and expenses in under 10 seconds. Features on-device offline receipt OCR scanning, savings goals, automated recurring transactions, monthly spending analytics, local scheduled reminders, and 6 dynamic color themes with Dark Mode.",
    description_id:
      "Aplikasi mobile pencatat keuangan pribadi berbasis Flutter dan Supabase yang dirancang agar pengguna dapat mencatat pemasukan dan pengeluaran harian dalam kurang dari 10 detik. Dilengkapi Scan Nota OCR on-device (offline), target tabungan, transaksi rutin otomatis, grafik statistik bulanan, notifikasi pengingat lokal, serta 6 tema warna dinamis dengan Mode Gelap.",
    image: "/images/projects/payocatet/01-cover-thumbnail-16x9.png",
    link_demo: null,
    link_github: "https://github.com/mhmmadarifin27/Payocatet",
    stacks: ["Flutter", "Dart", "Supabase", "PostgreSql"],
    highlights: [
      "Under-10s Expense Logging + Built-in Calculator",
      "100% Offline 2D Receipt OCR (Google ML Kit)",
      "6 Dynamic Material 3 Themes + 35 Automated Tests",
    ],
    highlights_id: [
      "Catat Transaksi < 10 Detik + Kalkulator Bawaan",
      "Scan Nota OCR 2D 100% Offline (Google ML Kit)",
      "6 Tema Warna Material 3 + 35 Automated Tests",
    ],
    gallery: [
      {
        src: "/images/projects/payocatet/01-cover-thumbnail-16x9.png",
        title: "PayoCatet Overview Showcase",
        title_id: "Pratinjau Utama PayoCatet",
        caption:
          "PayoCatet mobile dashboard in Golden Yellow theme showcasing instant balance visibility and Flutter engineering craft.",
        caption_id:
          "Tampilan utama PayoCatet dalam tema Kuning Emas yang menampilkan ringkasan saldo cepat dan arsitektur Flutter.",
        device: "desktop",
      },
      {
        src: "/images/projects/payocatet/02-beranda-dashboard-mobile.png",
        title: "Home Dashboard & Curved Sliding Navbar",
        title_id: "Beranda & Curved Sliding Navbar",
        caption:
          "Cash-flow summary, quick actions, 8 illustrated category icons, timestamped activity cards, and custom-painted curved bottom dock.",
        caption_id:
          "Ringkasan saldo & arus kas, 4 aksi cepat, 8 ikon kategori ilustrasi, kartu transaksi ber-timestamp, dan curved sliding navbar.",
        device: "mobile",
      },
      {
        src: "/images/projects/payocatet/03-login-modern-mobile.png",
        title: "Modern Authentication Flow",
        title_id: "Halaman Login & Daftar Modern",
        caption:
          "Themed gradient header with subtle light-beam accents, curved card container, segmented Login/Sign-Up toggle, and inline validation.",
        caption_id:
          "Header gradasi bertema dengan aksen garis cahaya, kartu bawah melengkung, segmented toggle Masuk/Daftar, dan validasi inline.",
        device: "mobile",
      },
      {
        src: "/images/projects/payocatet/04-scan-nota-ocr-16x9.png",
        title: "Offline On-Device Receipt OCR",
        title_id: "Scan Nota OCR Offline (On-Device)",
        caption:
          "Live receipt scan using Google ML Kit 2D bounding-box reconstruction to extract store name, total amount, QRIS method, and category offline.",
        caption_id:
          "Pemindaian struk digital dengan rekonstruksi baris 2D Google ML Kit untuk mengekstrak toko, total, metode QRIS, dan kategori secara offline.",
        device: "desktop",
      },
      {
        src: "/images/projects/payocatet/05-tabungan-dark-mode-16x9.png",
        title: "Savings Goals & Dark Mode Theme",
        title_id: "Target Tabungan & Mode Gelap",
        caption:
          "Savings goals interface rendered in Dark Mode + Coral Red palette with progress indicators and one-tap deposit/withdraw actions.",
        caption_id:
          "Halaman Target Tabungan dalam Mode Gelap + Tema Merah Koral dengan bar progres target dan aksi Setor/Tarik cepat.",
        device: "desktop",
      },
    ],
    content: `## Overview

Many people struggle to track daily spending because typical finance apps feel bloated, slow to launch, or demand too many taps for a small coffee purchase. **PayoCatet** solves this friction with a one-handed, **under-10-second logging experience** crafted in Flutter.

Combining frictionless entry (custom built-in expression calculator, zero-lag QWERTY note keyboard, and 100% offline receipt scanning) with secure **Supabase PostgreSQL** cloud sync, users can stay on top of daily cash flow, savings targets, recurring bills, and monthly category analytics effortlessly.

## Key Features

- **Under-10-Second Logging with Built-In Calculator & Keyboard:** One-handed bottom sheet featuring an inline expression calculator (\`+\`, \`-\`, \`×\`, \`÷\`), lag-free custom QWERTY keyboard, automatic Rupiah formatting, payment method tags (*Cash*, *QRIS / E-Wallet*, *Bank Transfer*), and automatic timestamps.
- **100% Free & Offline Receipt OCR Scanning:** Powered by **Google ML Kit Text Recognition** enhanced with a custom **2D Spatial Receipt Reconstruction Engine** that aligns fragmented thermal-receipt columns via bounding-box coordinates, normalizes OCR typos, recognizes Indonesian merchants (*Indomaret*, *Alfamart*, etc.), cross-checks \`Cash − Change\`, and presents 1-tap amount candidates.
- **Cash-Flow Integrated Savings Goals:** Create multiple savings targets with progress tracking, daily savings pace suggestions, and optional deposit/withdrawal sync directly to main cash flow.
- **Smart Activity Feed, Multi-Filter & Receipt-Style Details:** Date-grouped history with text search, multi-criteria filtering, receipt-styled detail pages, and Edit/Delete flows with undo support.
- **Visual Analytics & Automated Recurring Transactions:** Interactive \`fl_chart\` donut charts for monthly spending proportions plus automated recurring schedules (Daily, Weekly, Monthly, Yearly) with duplicate prevention.
- **Real Local Reminders, 6 Dynamic Themes & Dark Mode:** Scheduled local notifications (\`flutter_local_notifications\`) for daily logging, upcoming bills, and savings deadlines, wrapped in 6 dynamic Material 3 palettes (*Coral Red*, *Golden Yellow*, *Royal Purple*, *Sakura Pink*, *Emerald Green*, *Sage Teal*) with Dark Mode and a custom-painted curved sliding navbar.

## Architecture / Tech Highlights

- **Clean Layered Architecture & Repository Pattern:** Decouples Provider state managers (\`FinanceProvider\`, \`AuthProvider\`, \`NotificationProvider\`, \`ThemeProvider\`) from persistence through \`FinanceRepository\` (\`SupabaseFinanceRepository\` for production & \`LocalFinanceRepository\` for offline/testing).
- **Supabase PostgreSQL RLS & Triggers:** Every table (\`categories\`, \`transactions\`, \`recurring_transactions\`, \`savings_goals\`, \`savings_entries\`, \`user_settings\`) is secured with \`auth.uid() = user_id\` Row Level Security, automatic 24-category seeding triggers on sign-up, and unique partial indexes preventing duplicate recurring entries.
- **35 Automated Unit & Widget Tests:** Comprehensive \`flutter_test\` coverage validating currency formatters, 2D OCR parsers, leap-year recurring date logic, savings calculations, notifications, and end-to-end UI flows.

## Impact / Use Case

- **Target Users:** University students, young professionals, and freelancers seeking a fast, subscription-free daily finance companion.
- **Real Impact:** Cuts daily expense logging from minutes down to under 10 seconds (or a single receipt snap), exposes monthly spending leaks via visual charts, and builds stronger saving habits through actionable reminders.`,
    content_id: `## Ringkasan Proyek

Banyak orang kesulitan melacak pengeluaran harian karena aplikasi pencatat keuangan umumnya terlalu rumit, lambat saat dibuka, atau butuh terlalu banyak langkah untuk mencatat transaksi kecil. **PayoCatet** hadir menyelesaikan masalah tersebut dengan pendekatan pencatatan super cepat (**di bawah 10 detik**) dalam satu genggaman tangan.

Aplikasi ini menggabungkan input instan (kalkulator ekspresi & keyboard QWERTY bawaan serta pemindaian struk belanja otomatis secara offline) dengan sinkronisasi cloud aman berbasis **Supabase PostgreSQL**, sehingga pengguna dapat memantau arus kas, target tabungan, transaksi rutin, dan analisis pengeluaran bulanan secara real-time.

## Fitur Utama

- **Catat Transaksi Cepat (< 10 Detik) dengan Kalkulator & Keyboard Bawaan:** Bottom sheet satu tangan dilengkapi kalkulator ekspresi (\`+\`, \`-\`, \`×\`, \`÷\`), keyboard catatan QWERTY khusus bebas lag, auto-format Rupiah, metode pembayaran (*Tunai*, *QRIS / E-Wallet*, *Transfer*), dan stempel waktu otomatis.
- **Scan Nota Otomatis (On-Device OCR — 100% Gratis & Offline):** Memanfaatkan **Google ML Kit Text Recognition** dengan rekonstruksi baris visual 2D berbasis *bounding box*, normalisasi typo OCR, pengenalan merchant Indonesia (*Indomaret*, *Alfamart*, dll.), verifikasi matematika \`Tunai − Kembalian\`, dan *review sheet* kandidat nominal 1-ketuk.
- **Target Tabungan Terintegrasi Arus Kas:** Buat beberapa target tabungan (dana darurat, gadget, dll.) lengkap dengan persentase progres, rekomendasi setoran harian, dan opsi setor/tarik yang tersinkron langsung ke saldo utama.
- **Aktivitas, Pencarian, Filter Lengkap & Detail Struk:** Riwayat transaksi dikelompokkan per tanggal dengan filter multi-kriteria serta halaman detail bergaya struk dengan aksi Edit, Hapus, dan *Undo*.
- **Statistik Visual & Transaksi Rutin Otomatis:** Grafik donat interaktif (\`fl_chart\`) untuk proporsi pengeluaran bulanan, dipadukan penjadwalan transaksi rutin (Harian, Mingguan, Bulanan, Tahunan) anti-duplikasi.
- **Pengingat Lokal Nyata, 6 Tema Warna Dinamis & Mode Gelap:** Notifikasi terjadwal via \`flutter_local_notifications\` untuk pengingat harian, H-1 tagihan rutin, dan H-3 tenggat tabungan, lengkap dengan 6 palet warna (*Merah Koral*, *Kuning Emas*, *Ungu Royal*, *Pink Sakura*, *Hijau Zamrud*, *Teal Sage*), Mode Gelap, dan *curved sliding navbar*.

## Arsitektur & Sorotan Teknis

- **Clean Layered Architecture & Repository Pattern:** Memisahkan Provider (\`FinanceProvider\`, \`AuthProvider\`, \`NotificationProvider\`, \`ThemeProvider\`) dari lapisan data melalui abstraksi \`FinanceRepository\` (\`SupabaseFinanceRepository\` untuk produksi & \`LocalFinanceRepository\` untuk pengujian lokal).
- **Keamanan PostgreSQL RLS & Database Triggers:** Seluruh tabel diamankan dengan kebijakan RLS \`auth.uid() = user_id\`, dilengkapi *trigger* penyemaian 24 kategori otomatis saat pendaftaran serta *unique partial index* anti-duplikat transaksi rutin.
- **2D Spatial Receipt Reconstruction Engine:** Mengubah blok teks ML Kit yang terpecah antar-kolom pada struk thermal menjadi baris sejajar berdasarkan koordinat \`Rect\`, meningkatkan akurasi tanpa biaya API eksternal.
- **35 Automated Unit & Widget Tests:** Memverifikasi formatter nominal, parser OCR 2D, perhitungan tanggal kabisat transaksi rutin, logika tabungan, jadwal notifikasi, hingga alur UI end-to-end.

## Dampak & Manfaat Nyata

- **Target Pengguna:** Mahasiswa, pekerja muda, freelancer, dan individu yang ingin membangun kebiasaan mencatat keuangan harian tanpa ribet dan tanpa biaya langganan.
- **Manfaat Nyata:** Memangkas waktu pencatatan transaksi menjadi di bawah 10 detik, mengungkap kebocoran pengeluaran lewat grafik kategori, dan membantu pengguna lebih disiplin menabung.`,
    is_show: true,
    is_featured: true,
  },
  {
    id: 4,
    title: "TYLER DURDEN — Streetwear Catalog & Brand Journal",
    title_id: "TYLER DURDEN — Katalog Streetwear & Jurnal Brand",
    slug: "tyler-durden-streetwear-astro",
    category: "E-Commerce",
    role: "Front-End Developer & UI Designer",
    role_id: "Front-End Developer & UI Designer",
    year: "2026",
    description:
      "A Project Mayhem-inspired streetwear catalog and interactive editorial brand journal featuring 60 curated products, category and tag filtering, a persistent localStorage shopping cart with direct WhatsApp checkout, and an interactive storyboard timeline. Built with Astro, React, and Tailwind CSS v4.",
    description_id:
      "Website katalog streetwear bertema Project Mayhem dengan 60 produk terkurasi, filter kategori & tag interaktif, keranjang belanja persisten berbasis localStorage dengan checkout langsung ke WhatsApp, serta halaman jurnal naratif interaktif. Dibangun dengan Astro, React, dan Tailwind CSS v4 untuk performa statis super cepat.",
    image: "/images/projects/tyler-durden/cover.svg",
    link_demo: null,
    link_github: "https://github.com/mhmmadarifin27/tylerdurden",
    stacks: ["Astro.js", "React.js", "TypeScript", "TailwindCSS", "Vite"],
    highlights: [
      "Astro 5 Static Site + React 19 Islands",
      "60 Curated Products & Quick-View Modal",
      "Zero-Backend Cart + Direct WhatsApp Checkout",
    ],
    highlights_id: [
      "Astro 5 Static Generation + React 19 Islands",
      "60 Produk Terkurasi & Modal Quick-View Interaktif",
      "Keranjang Persisten + Checkout Langsung WhatsApp",
    ],
    gallery: [
      {
        src: "/images/projects/tyler-durden/cover.svg",
        title: "Editorial Concept Cover",
        title_id: "Cover Editorial Konsep",
        caption:
          "Dark gritty Project Mayhem editorial storefront concept highlighting the 60-piece streetwear archive, React islands, and direct WhatsApp dispatch.",
        caption_id:
          "Cover editorial bertema gelap Project Mayhem yang menampilkan katalog 60 produk streetwear, arsitektur Astro + React, dan alur checkout WhatsApp.",
        device: "desktop",
      },
    ],
    content: `## Overview

**TYLER DURDEN | Project Mayhem** is an independent streetwear storefront and editorial lookbook pairing dark, gritty cinematic storytelling with a lightweight, zero-backend ordering flow.

To maximize First Contentful Paint, bundle efficiency, and stack diversity across my portfolio, the project was re-architected into **Astro 5** with clean modular data and **React 19 interactive islands**—delivering ultra-fast static HTML pages while preserving rich interactivity across the product catalog, quick-view modals, persistent shopping cart, and interactive brand storyboard.

## Key Features

- **Interactive Product Catalog (60 Curated Items):** Showcases 60 streetwear pieces across 6 categories (\`jackets\`, \`tees\`, \`boots\`, \`jerseys\`, \`accessories\`, \`pants\`) and 3 curation tags (\`new\`, \`essential\`, \`limited\`) with horizontal auto-scrolling sliders, navigation controls, and scroll progress indicators.
- **Product Quick-View Modal:** 3-tab product inspector (*Concept*, *Specs*, *Directive*) with size picker (\`S\`, \`M\`, \`L\`, \`XL\`), quantity adjuster, and automatic subtotal preview before dispatching to the bag.
- **Persistent Cart & Direct WhatsApp Checkout:** Slide-over cart drawer persisted in \`localStorage\`, displaying USD totals alongside estimated Indonesian Rupiah (\`IDR\`) conversion, and formatting the entire itemized order + shipping info into a structured \`wa.me\` WhatsApp message.
- **Interactive Brand Journal & Storyboard (\`/journal\`):** Dedicated editorial timeline presenting brand lore and philosophy across Chapters 01–04 with interactive tab navigation and visual lookbook frames.
- **Thematic Modals & Terminal Newsletter:** Includes *The Manifesto* modal, *Space Monkey ID* easter-egg membership card, *Visit The Compound* location modal, terminal-style newsletter signup, and real-time toast notifications.

## Architecture / Tech Highlights

- **Astro 5 Static Output + React Islands:** Compiles pure static HTML (\`/index.html\` and \`/journal/index.html\`) for instant loads while selectively hydrating interactive UI islands via \`@astrojs/react\`.
- **Clean Data & Shared Chunk Separation:** Decouples product (\`src/data/products.ts\`) and story (\`src/data/chapters.ts\`) datasets from modular UI components (\`CartDrawer\`, \`ProductModal\`, \`SiteModals\`, \`ManifestoModal\`), allowing Vite to optimize shared bundles across pages.
- **Tailwind CSS v4 via Vite Plugin:** Powered by \`@tailwindcss/vite\` with custom editorial typography tokens, marquee animations, and gritty dark scrollbars.
- **Zero-Backend Commerce:** Combines Web Storage API persistence and WhatsApp URL deep-linking for zero hosting/database overhead.

## Impact / Use Case

- **Target Users:** Independent fashion labels, streetwear SMEs, merchandise drops, and creative studios seeking strong brand storytelling paired with direct WhatsApp order conversion.
- **Real Impact:** Delivers blazing-fast browsing across desktop and mobile at zero server cost while converting shoppers straight into cleanly formatted WhatsApp orders.`,
    content_id: `## Ringkasan Proyek

**TYLER DURDEN | Project Mayhem** adalah aplikasi web *brand storefront* dan *editorial lookbook* yang memadukan pengalaman belanja streetwear dengan storytelling bergaya sinematik gelap (*dark gritty aesthetic*) serta alur pemesanan ringkas tanpa backend e-commerce yang berat.

Untuk memaksimalkan kecepatan akses awal (*First Contentful Paint*) dan efisiensi bundle, proyek ini dibangun dengan **Astro 5** bersama **React 19 Islands** serta pemisahan data dan komponen secara modular. Hasilnya adalah situs statis super cepat yang tetap kaya interaksi pada katalog produk, modal detail, keranjang belanja, dan papan cerita (*storyboard*) sejarah brand.

## Fitur Utama

- **Katalog Produk Interaktif (60 Produk Terkurasi):** Menampilkan 60 item streetwear dalam 6 kategori (\`jackets\`, \`tees\`, \`boots\`, \`jerseys\`, \`accessories\`, \`pants\`) dan 3 label kurasi (\`new\`, \`essential\`, \`limited\`), lengkap dengan slider horizontal, navigasi kiri/kanan, dan indikator progres gulir.
- **Modal Quick-View Produk:** Modal detail produk dengan 3 tab (*Concept*, *Specs*, *Directive*), pemilih ukuran (\`S\`, \`M\`, \`L\`, \`XL\`), pengatur kuantitas, dan kalkulasi subtotal otomatis.
- **Keranjang Belanja Persisten & Checkout WhatsApp Langsung:** Drawer keranjang tersimpan otomatis di \`localStorage\`, menghitung total harga USD sekaligus konversi estimasi Rupiah (\`IDR\`), lalu memformat ringkasan pesanan & data pengiriman langsung ke pesan WhatsApp (\`wa.me\`).
- **Jurnal Brand & Storyboard Interaktif (\`/journal\`):** Halaman editorial khusus berisi narasi sejarah, filosofi, dan misi brand dalam format *Interactive Storyboard* (Bab 01–04) dengan navigasi tab interaktif.
- **Modal Tematik, Newsletter Terminal & Notifikasi Toast:** Dilengkapi modal *The Manifesto*, kartu keanggotaan easter egg *Space Monkey ID*, info lokasi *Visit The Compound*, form newsletter bergaya terminal, dan notifikasi toast real-time.

## Arsitektur & Sorotan Teknis

- **Astro 5 Static Generation + React Islands:** Menghasilkan HTML statis murni (\`/index.html\` & \`/journal/index.html\`) yang sangat cepat dimuat sambil menghidrasi komponen interaktif secara selektif lewat \`@astrojs/react\`.
- **Pemisahan Data & Komponen Modular:** Memisahkan dataset produk (\`src/data/products.ts\`) dan cerita (\`src/data/chapters.ts\`) dari lapisan UI serta mengekstrak komponen bersama sehingga Vite memecah shared chunk secara efisien.
- **Tailwind CSS v4 via Vite Plugin:** Menggunakan \`@tailwindcss/vite\` dengan custom theme tokens tipografi editorial, animasi marquee kustom, dan tema gelap konsisten.
- **Zero-Backend Commerce Flow:** Memanfaatkan \`localStorage\` dan WhatsApp deep-link untuk checkout instan tanpa biaya server pembayaran atau database eksternal.

## Dampak & Manfaat Nyata

- **Target Pengguna:** Brand fashion independen, UMKM streetwear, kolektor merchandise, dan studio kreatif yang mengutamakan storytelling brand kuat dengan konversi langsung ke WhatsApp.
- **Manfaat Nyata:** Pengalaman katalog cepat dan responsif di desktop maupun mobile dengan biaya hosting nol (static site), serta format pesanan WhatsApp yang rapi siap diproses admin.`,
    is_show: true,
    is_featured: false,
  },
];

export const MOCK_PROJECTS: ProjectItem[] = PROJECTS_DATA;

export const getProjectsData = async (): Promise<ProjectItem[]> => {
  return PROJECTS_DATA;
};

export const getProjectsDataBySlug = async (
  slug: string,
): Promise<ProjectItem | null> => {
  const found = PROJECTS_DATA.find((item) => item.slug === slug);
  return found ?? null;
};
