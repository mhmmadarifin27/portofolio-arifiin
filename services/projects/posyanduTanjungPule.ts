import { ProjectItem } from "@/common/types/projects";

export const posyanduTanjungPuleProject: ProjectItem = {
  id: 16,
  title:
    "Posyandu Flamboyan Desa Tanjung Pule — Integrated Community Health System",
  title_id: "Sistem Informasi Posyandu Flamboyan Desa Tanjung Pule",
  slug: "posyandu-tanjung-pule",
  category: "Web Platform",
  role: "Full-Stack Web Developer",
  role_id: "Full-Stack Web Developer",
  year: "2026",
  description:
    "An integrated community health information system for Posyandu Flamboyan Desa Tanjung Pule digitizing toddler (automated WHO Z-Score nutrition assessment), maternal (EDD & CED detection), breastfeeding nutrition assistance (MBG), and elderly health records. Includes a public health portal, real-time Chart.js analytics dashboard, and one-click Microsoft Word (.doc) KMS & village recap exports.",
  description_id:
    "Aplikasi web sistem informasi dan manajemen layanan kesehatan terpadu untuk Posyandu Flamboyan Desa Tanjung Pule yang mendigitalisasi pencatatan Balita (kalkulasi gizi otomatis standar WHO Z-Score), Ibu Hamil (HPL & deteksi KEK), Ibu Menyusui (program MBG), serta Lansia. Dilengkapi portal informasi publik interaktif, dashboard statistik real-time Chart.js, dan ekspor otomatis kartu KMS serta laporan rekap ke Microsoft Word (.doc).",
  image: "/images/projects/posyandu-tanjung-pule/01-cover-landing-desktop.png",
  link_demo: null,
  link_github: null,
  stacks: ["Laravel", "PHP", "TailwindCSS", "JavaScript", "Vite", "MySql"],
  highlights: [
    "Automated WHO Z-Score Nutrition (0–60 Mo) & Maternal CED Risk Detection",
    "4 Complete Community Health Cycles (Toddlers, Pregnant, MBG, Elderly)",
    "Zero-Dependency Official Letterhead Microsoft Word (.doc) KMS & Recaps",
  ],
  highlights_id: [
    "Kalkulasi Gizi Otomatis WHO Z-Score (0–60 Bln) & Deteksi Risiko KEK",
    "4 Siklus Layanan Terpadu (Balita, Ibu Hamil, Program MBG, & Lansia)",
    "Ekspor Instan Kartu KMS & Laporan Rekap Resmi Microsoft Word (.doc)",
  ],
  gallery: [
    {
      src: "/images/projects/posyandu-tanjung-pule/01-cover-landing-desktop.png",
      title: "Public Health Portal — Posyandu Flamboyan Desa Tanjung Pule",
      title_id: "Portal Publik — Posyandu Flamboyan Desa Tanjung Pule",
      caption:
        "Community-facing landing page with signature maroon navigation, hero activity slider, health news, real-time statistics modal, and cadre login gateway.",
      caption_id:
        "Halaman depan portal publik dengan navbar maroon khas, hero slider kegiatan, berita kesehatan, modal statistik real-time, serta akses Login Kader.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandu-tanjung-pule/02-dashboard-admin-desktop.png",
      title: "Admin Analytics Dashboard & Live Chart.js Overview",
      title_id: "Dashboard Utama Admin & Grafik Statistik Chart.js",
      caption:
        "Real-time operational overview tracking registered toddlers, pregnant mothers, breastfeeding participants, elderly citizens, gender donut chart, and active cadres.",
      caption_id:
        "Ringkasan KPI real-time untuk jumlah Balita, Ibu Hamil, Ibu Menyusui, Lansia, grafik donat Chart.js, serta ringkasan total kader aktif.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandu-tanjung-pule/03-manajemen-balita-desktop.png",
      title: "Toddler Registry & Village Report Export",
      title_id: "Manajemen Data Balita & Ekspor Laporan Lengkap",
      caption:
        "Master toddler directory with unique NIK validation, family registration tracking, quick checkup access, and one-click Microsoft Word report export.",
      caption_id:
        "Tabel daftar balita terdaftar dengan validasi NIK unik, pencatatan KK, akses cepat pemeriksaan rutin, dan tombol ekspor Laporan Lengkap Word.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandu-tanjung-pule/04-pemeriksaan-kms-who-desktop.png",
      title: "Automated WHO Z-Score Growth Checkup & KMS Download",
      title_id: "Pemeriksaan Rutin Balita (WHO Z-Score) & Unduh KMS",
      caption:
        "Routine weighing and immunization entry form backed by the seeded WHO Weight-for-Age reference table (0–60 months) with instant printable KMS (.doc) generation.",
      caption_id:
        "Formulir input penimbangan, tinggi, lingkar kepala/lengan, imunisasi, dan vitamin A dengan kalkulasi status gizi WHO otomatis serta tombol Download KMS.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandu-tanjung-pule/05-manajemen-ibu-hamil-desktop.png",
      title: "Maternal ANC Monitoring & MBG Program Tracking",
      title_id: "Manajemen Ibu Hamil (ANC), HPL & Rekap Program MBG",
      caption:
        "Tracks pregnant mothers with automatic Expected Delivery Date (HPL) computation, CED risk alerts (MUAC < 23.5 cm), and MBG nutrition recap exports.",
      caption_id:
        "Pengelolaan data ibu hamil dengan perhitungan HPL otomatis, deteksi dini risiko KEK (LILA < 23.5 cm), serta ekspor rekap program MBG.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandu-tanjung-pule/06-edukasi-kesehatan-desktop.png",
      title: "Public Health Education & Stunting Prevention Hub",
      title_id: "Pojok Edukasi Kesehatan & Pencegahan Stunting",
      caption:
        "Curated public health articles covering stunting prevention, elderly nutrition, vitamin A supplementation, and dengue prevention for village families.",
      caption_id:
        "Kumpulan artikel edukasi kesehatan warga seputar pencegahan stunting, gizi lansia, manfaat vitamin A, serta pencegahan DBD.",
      device: "desktop",
    },
    {
      src: "/images/projects/posyandu-tanjung-pule/07-landing-mobile.png",
      title: "Mobile Responsive Community Landing Page",
      title_id: "Tampilan Mobile Responsif — Portal Publik Posyandu",
      caption:
        "Mobile-first public portal enabling village residents to browse announcements, activity news, and health articles smoothly from smartphones.",
      caption_id:
        "Antarmuka mobile responsif agar warga desa mudah mengakses jadwal, berita kegiatan, dan artikel kesehatan langsung dari ponsel.",
      device: "mobile",
    },
    {
      src: "/images/projects/posyandu-tanjung-pule/08-dashboard-mobile.png",
      title: "Mobile Responsive Cadre Admin Dashboard",
      title_id: "Tampilan Mobile Responsif — Dashboard Admin Kader",
      caption:
        "Touch-friendly cadre dashboard with collapsible navigation drawer and stacked real-time KPI cards for on-site Posyandu sessions.",
      caption_id:
        "Dashboard kader ramah sentuh dengan menu navigasi lipat dan kartu statistik vertikal yang praktis saat pencatatan di lapangan.",
      device: "mobile",
    },
  ],
  is_show: true,
  is_featured: true,
  content: `## Overview

Village-level Posyandu operations traditionally rely on physical register books and paper Growth Monitoring Cards (KMS), making monthly reporting slow, cross-month tracking error-prone, and early detection of toddler malnutrition/stunting or maternal Chronic Energy Deficiency (CED/KEK) harder to spot promptly.

**Posyandu Flamboyan Desa Tanjung Pule Information System** addresses these challenges by unifying two sides in one web platform: a **Public Portal** where villagers access announcements, schedules, facility info, cadre profiles, live statistics, and health education articles; and a **Cadre/Admin Dashboard** managing all four community health cycles—Toddlers, Pregnant Mothers, Breastfeeding Mothers (MBG), and Elderly Citizens—accurately and efficiently.

## Key Features

- **Toddler Management & Automated WHO Z-Score Nutrition:** Registers toddlers with unique NIK validation, records routine weight, height, head/arm circumference, immunizations, and vitamin A, and automatically classifies nutrition status (*Severely Underweight, Underweight, Normal, Overweight*) against the seeded \`standar_whos\` reference table (0–60 months, male & female).
- **Maternal ANC Monitoring & CED (KEK) Risk Detection:** Automatically calculates Expected Delivery Date (\`HPL = HPHT + 280 days\`), logs ANC checkups (weight, MUAC/LILA, blood pressure, fundal height, fetal heart rate), and flags high-risk **KEK** cases (\`LILA < 23.5 cm\`).
- **Breastfeeding Mothers & Free Nutritious Meals (MBG) Tracking:** Records breastfeeding mothers, calculates baby age / nursing duration automatically, and logs MBG meal distribution history (date, menu, portions, notes).
- **Elderly Health Services:** Registers senior citizens with automatic age grouping (*Adult / Pre-Elderly / Elderly*) and tracks routine blood pressure, weight, blood glucose, uric acid, cholesterol, and health notes.
- **One-Click Official Microsoft Word (\`.doc\`) Exports:** Generates printable **Individual Toddler KMS Cards**, **Maternal Control Cards**, **Personal MBG History Cards**, **Elderly Health Cards**, and **Complete Village Posyandu Recaps** formatted with official letterheads.
- **Public Portal & Internal Activity CMS:** Interactive hero slider, Chart.js real-time statistics modal, health education hub, organizational structure, plus an admin CMS for managing activity news, facilities, cadre profiles, and medicine stock.

## Architecture / Tech Highlights

- **Structured Laravel 12 MVC & Eloquent Relationships:** Powered by 14 Eloquent Models and 20 migrations cleanly separating participant master tables (Toddlers, Pregnant Mothers, Breastfeeding Mothers, Elderly) from cascading checkup histories (\`hasMany\`).
- **Local WHO Reference Seeding:** \`StandarWhoSeeder\` populates the complete WHO Weight-for-Age reference curves (\`-3SD\` to \`+3SD\`, 0–60 months) inside \`standar_whos\`, delivering instant server-side nutrition classification with zero external API dependencies.
- **Role-Protected Access & Validation:** Secured via **Laravel Breeze** (\`auth\` and \`verified\` middleware), Bcrypt hashing, CSRF protection, and server-side validation including unique NIK constraints.
- **Lightweight Reactive Frontend & Zero-Dependency Word Export:** Pairs **Tailwind CSS**, **Alpine.js**, and **Chart.js** via **Vite** with custom Blade-driven \`application/vnd.ms-word\` export templates that open directly in Microsoft Word for easy letterhead adjustments.

## Impact & Use Case

- **Posyandu Cadres & Village Midwives:** Drastically cuts monthly report preparation time, eliminates manual WHO Z-Score and HPL calculation mistakes, and prints official KMS and MBG recaps in seconds.
- **Desa Tanjung Pule Residents:** Gains transparent access to Posyandu activity news, schedules, facilities, active cadres, and preventive health education.
- **Village Government & Supervising Puskesmas:** Receives real-time demographic and target summaries to support timely community nutrition and health interventions.`,
  content_id: `## Ringkasan Proyek

Pencatatan layanan kesehatan di tingkat Posyandu desa umumnya masih dilakukan secara manual menggunakan buku register fisik dan Kartu Menuju Sehat (KMS) kertas. Hal ini sering menimbulkan kendala dalam rekapitulasi laporan bulanan, pelacakan riwayat pemeriksaan lintas bulan, serta keterlambatan deteksi dini kasus gizi kurang/stunting pada balita maupun Kekurangan Energi Kronis (KEK) pada ibu hamil.

**Sistem Informasi Posyandu Flamboyan Desa Tanjung Pule** dibangun untuk menjawab permasalahan tersebut dengan menghadirkan dua sisi layanan dalam satu platform web: **Portal Publik** bagi warga desa untuk mengakses berita kegiatan, jadwal, sarana prasarana, profil kader, statistik warga, serta artikel edukasi kesehatan; dan **Dashboard Kader/Admin** untuk mengelola seluruh siklus layanan kesehatan masyarakat (Balita, Ibu Hamil, Ibu Menyusui, dan Lansia) secara cepat, terstruktur, dan akurat.

## Fitur Utama

- **Manajemen Balita & Kalkulasi Status Gizi Otomatis (WHO Z-Score):** Mendukung registrasi balita dengan validasi NIK unik, pencatatan penimbangan rutin (berat badan, tinggi badan, lingkar kepala, lingkar lengan, imunisasi, dan vitamin A), serta klasifikasi status gizi otomatis (*Gizi Buruk, Gizi Kurang, Gizi Baik, Gizi Lebih*) berdasarkan tabel referensi \`standar_whos\` (usia 0–60 bulan, Laki-laki & Perempuan).
- **Pemantauan Ibu Hamil & Deteksi Risiko KEK:** Menghitung otomatis Hari Perkiraan Lahir (\`HPL = HPHT + 280 hari\`), mencatat pemeriksaan ANC (berat badan, LILA, tekanan darah, tinggi fundus, denyut jantung janin), dan mendeteksi otomatis status risiko tinggi **KEK** berdasarkan standar Kemenkes (\`LILA < 23.5 cm\`).
- **Monitoring Ibu Menyusui & Program MBG (Makan Bergizi Gratis):** Mencatat data ibu menyusui, menghitung durasi menyusui/usia bayi secara otomatis, serta melacak riwayat distribusi paket Makan Bergizi Gratis (tanggal, menu, porsi, dan keterangan).
- **Layanan Kesehatan Lansia:** Registrasi warga senior dengan pengelompokan kategori usia otomatis (*Dewasa / Pra Lansia / Lansia*) serta pencatatan pemeriksaan berkala meliputi tekanan darah, berat badan, gula darah, asam urat, kolesterol, dan keluhan.
- **Ekspor Otomatis Dokumen & Laporan Microsoft Word (\`.doc\`):** Kader dapat mencetak langsung **KMS per Balita**, **Kartu Kontrol Ibu Hamil**, **Kartu Riwayat MBG Personal**, **Kartu Sehat Lansia**, hingga **Laporan Rekap Lengkap Posyandu** dalam format \`.doc\` siap cetak dengan kop surat resmi.
- **Portal Publik & CMS Kegiatan Posyandu:** Menyediakan halaman beranda dengan hero slider interaktif, modal statistik real-time berbasis Chart.js, direktori edukasi kesehatan, struktur organisasi, serta CMS internal bagi admin untuk mengelola berita kegiatan, sarana prasarana, biodata kader, dan stok obat.

## Arsitektur & Sorotan Teknis

- **Arsitektur MVC Laravel 12 & Relasi Eloquent Terstruktur:** Menggunakan 14 Eloquent Model dan 20 file migrasi yang memisahkan data master peserta (Balita, Ibu Hamil, Ibu Menyusui, Lansia) dengan tabel riwayat pemeriksaan masing-masing (\`hasMany\` dengan penghapusan berjenjang/cascade).
- **Database Seeding Referensi Medis WHO:** Tabel \`standar_whos\` diisi melalui \`StandarWhoSeeder\` yang memuat kurva referensi *Weight-for-Age* WHO (\`-3SD\` hingga \`+3SD\`) untuk 0–60 bulan pada anak laki-laki dan perempuan, sehingga penilaian gizi berjalan instan di sisi server tanpa ketergantungan API eksternal.
- **Autentikasi & Keamanan Akses:** Menggunakan Laravel Breeze dengan middleware \`auth\` dan \`verified\` untuk memisahkan area publik dan area operasional kader, lengkap dengan hashing password Bcrypt, proteksi CSRF, dan validasi server-side (termasuk keunikan NIK).
- **Antarmuka Responsif & Zero-Dependency Word Export:** Memadukan **Tailwind CSS**, **Alpine.js**, dan **Chart.js** via **Vite** dengan template Blade khusus ber-header \`application/vnd.ms-word\` yang menghasilkan dokumen \`.doc\` siap edit di Microsoft Word.

## Dampak & Manfaat Nyata

- **Kader Posyandu & Bidan Desa:** Memangkas waktu pencatatan dan penyusunan laporan bulanan secara signifikan, meminimalkan kesalahan hitung manual status gizi balita maupun HPL ibu hamil, serta mempermudah pencetakan kartu kontrol dan rekap program MBG.
- **Warga Desa Tanjung Pule:** Mendapatkan akses informasi transparan mengenai jadwal dan berita kegiatan Posyandu, fasilitas yang tersedia, profil kader aktif, serta artikel edukasi pencegahan stunting, DBD, dan hipertensi.
- **Pemerintah Desa / Puskesmas Pembina:** Memperoleh gambaran statistik sasaran Posyandu secara real-time untuk mendukung pengambilan keputusan intervensi gizi dan kesehatan masyarakat desa.`,
};
