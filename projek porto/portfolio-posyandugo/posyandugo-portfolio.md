# Portofolio Proyek — PosyanduGo

## 1. Identitas Proyek

- **Judul Proyek**: PosyanduGo — Multi-Tenant Community Health SaaS & SAW Nutrition DSS
- **Slug**: `posyandugo-saas-spk-gizi`
- **Ringkasan (ID)**: Platform SaaS multi-tenant berbasis web untuk digitalisasi layanan Posyandu terpadu (e-KMS digital standar WHO, skrining Ibu Hamil/Menyusui & Lansia PTM, serta pelaporan resmi), dilengkapi Sistem Pendukung Keputusan metode *Simple Additive Weighting* (SAW) guna menentukan prioritas penerima Menu Bergizi Gratis (MBG) secara objektif.
- **Ringkasan (EN)**: A multi-tenant web SaaS platform for end-to-end community health post (Posyandu) digitization—featuring automated WHO e-KMS growth tracking, maternal & elderly screenings, and official reporting—integrated with a Simple Additive Weighting (SAW) Decision Support System for objective nutrition aid prioritization.
- **Tech Stack Utama**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Supabase (PostgreSQL, Auth, Row Level Security), Framer Motion, Recharts, SheetJS (`xlsx`), Radix UI / Base UI, Lucide Icons, Vercel
- **Link GitHub**: https://github.com/mhmmadarifin27/Posyandu-melati
- **Link Live Demo**: https://posyandugo.vercel.app

---

## 2. Penjelasan Lengkap (Siap Pakai untuk Halaman Detail Portofolio)

## Overview

Operasional Pos Pelayanan Terpadu (Posyandu) di tingkat masyarakat umumnya masih mengandalkan buku register fisik dan plot Kartu Menuju Sehat (KMS) secara manual. Pendekatan konvensional ini rentan menyebabkan kehilangan arsip riwayat kesehatan, keterlambatan deteksi dini risiko stunting maupun *Weight Faltering* (2T), lamanya proses rekapitulasi bulanan ke Puskesmas, serta ketidaktepatan sasaran dalam penyaluran bantuan Makanan Bergizi Gratis (MBG) tambahan.

**PosyanduGo** hadir sebagai platform *Software as a Service* (SaaS) berbasis web berarsitektur *multi-tenant* yang menghubungkan Puskesmas Pembina dengan banyak unit Posyandu dalam satu sistem awan terpusat tanpa instalasi lokal. Selain mendigitalisasi pencatatan seluruh siklus hidup warga (Balita, Ibu Hamil, Ibu Menyusui, hingga Lansia), aplikasi ini mengintegrasikan mesin Sistem Pendukung Keputusan (SPK) berbasis algoritma *Simple Additive Weighting* (SAW) untuk merangking prioritas penerima intervensi gizi secara otomatis, transparan, dan terukur.

## Key Features

1. **Antropometri Balita & Kurva e-KMS Digital Standar WHO 2006**
   Pencatatan penimbangan bulanan (BB, TB, lingkar kepala, Vitamin A, obat cacing, imunisasi) yang secara otomatis menghitung nilai Z-Score (`BB/U`, `TB/U`, `BB/TB`) berbasis parameter LMS WHO Anthro 2006, mengevaluasi Kenaikan Berat Minimal (KBM), mendeteksi sinyal dini *Weight Faltering* (`2T`) dan `BGM`, serta memplot grafik kurva pertumbuhan interaktif menggunakan Recharts.
2. **Sistem Pendukung Keputusan (SPK) Rekomendasi Menu MBG — Metode SAW**
   Mesin perankingan multi-kriteria (`lib/mcdm-engine.ts`) mengevaluasi seluruh kandidat sasaran (Balita, Ibu Hamil, Ibu Menyusui, Lansia) menggunakan 5 kriteria *Benefit* berbobot (`C1 Defisit Gizi 30%`, `C2 Tren Pertumbuhan/ASI 25%`, `C3 Komplikasi & Anemia 20%`, `C4 Ekonomi DTKS 15%`, `C5 Keluhan Fisik 10%`). Dilengkapi modal transparansi matriks keputusan ($X$), matriks normalisasi ($R$), matriks terbobot ($W \cdot R$), skor preferensi ($V_i$), dan pencatatan distribusi paket MBG.
3. **Skrining Terpadu Ibu Hamil, Ibu Menyusui & Posyandu Lansia (PTM)**
   Deteksi otomatis risiko Kurang Energi Kronis (KEK dengan `LiLA < 23,5 cm`) dan Anemia (`Hb < 11 g/dL`) pada Ibu Hamil, pemantauan ASI Eksklusif & Vitamin A nifas pada Ibu Menyusui, serta kalkulasi IMT, klasifikasi Hipertensi, dan Diabetes (GDS, kolesterol, asam urat) untuk Posyandu Lansia.
4. **Cetak Laporan Bulanan Resmi Berkop Surat Kustom & Ekspor Excel**
   Setiap unit Posyandu dapat mengustomisasi kop surat resmi (logo, instansi, Puskesmas pembina, alamat, dan penandatangan), mencetak dokumen rekapitulasi bulanan berformat A4 siap PDF, serta mengekspor seluruh dataset operasional ke spreadsheet `.xlsx` menggunakan SheetJS.
5. **Pendaftaran Mandiri Multi-Tenant & Portal Supervisi Puskesmas (Super Admin)**
   Unit Posyandu baru dapat mendaftar mandiri melalui `/daftar`. Super Admin Puskesmas memverifikasi dan menyetujui (ACC) antrean pendaftaran di `/super-admin/persetujuan` (secara atomik membentuk unit tenant baru dan menautkan akun admin), memantau rekapitulasi gizi lintas wilayah, mengaudit hasil SPK SAW seluruh unit, serta mengelola galeri & jadwal CMS *landing page* publik.
6. **Landing Page Bilingual (ID/EN) dengan Scroll-Driven Hero Interaktif**
   Halaman publik responsif yang menampilkan transisi *scroll-driven iris wipe* menggunakan Framer Motion dengan sinkronisasi *preview* Desktop & Mobile nyata, katalog fitur interaktif, galeri kegiatan, jadwal sesi, dan FAQ.

## Architecture / Tech Highlights

- **Strict Multi-Tenant Data Isolation (PostgreSQL RLS)**: 14 tabel relasional di Supabase PostgreSQL (`posyandu`, `profiles`, `posyandu_registrations`, `balita`, `pemeriksaan_balita`, `ibu_hamil`, `ibu_menyusui`, `lansia`, `pemeriksaan_lansia`, `menu_mbg`, `distribusi_mbg`, `landing_galeri`, `landing_jadwal`, `auth.users`) dilindungi kebijakan *Row Level Security* (RLS) berbasis `posyandu_id` sehingga Admin Posyandu tidak dapat mengakses maupun memodifikasi data unit lain (*Anti-IDOR*).
- **Server-Side RBAC & Signed HttpOnly Session**: Autentikasi menggabungkan Supabase Auth dengan *API Route* `/api/auth/session` yang memverifikasi profil otoritatif di server lalu menandatangani *cookie* sesi `HttpOnly` menggunakan kriptografi **HMAC-SHA256**. Seluruh rute terproteksi (`/super-admin/*`, `/dashboard`, `/balita`, `/e-kms`, `/rekomendasi-mbg`, dll.) dijaga pada level server oleh Next.js 16 Server Proxy (`proxy.ts`).
- **Zero-Flicker Persistent Portal & Parallel Cloud Sync**: Arsitektur *persistent layout shell* (`PortalShell.tsx`) dipadukan dengan 22/23 rute *static prerendering* (`○ Static`) dan sinkronisasi paralel `Promise.all` (dilengkapi *cooldown* 30 detik & *in-flight deduplication*) menghasilkan perpindahan antar menu yang instan tanpa kedipan *fallback*.
- **Deterministic Clinical & MCDM Engines**: Modul kalkulasi Z-Score WHO (`lib/who-growth-data.ts`) dan mesin SAW (`lib/mcdm-engine.ts`) ditulis dalam TypeScript murni yang tervalidasi presisi 4 angka di belakang koma (`0,0000` selisih terhadap perhitungan manual spreadsheet).

## Impact / Use Case

- **Pengguna Utama**: Admin Posyandu (peran terpadu Kader & Bidan Desa) sebagai operator layanan harian tingkat RW/Kelurahan, serta Super Admin (UPTD Puskesmas Pembina) sebagai pengawas status gizi lintas wilayah.
- **Manfaat Nyata**: Menghilangkan ketergantungan buku register fisik yang rawan hilang, mempercepat analisis status gizi balita dan deteksi dini 2T/stunting ke dalam hitungan detik, memastikan penyaluran bantuan Menu Bergizi Gratis (MBG) berjalan objektif dan transparan berbasis data klinis-ekonomi, serta memangkas waktu penyusunan laporan bulanan ke Puskesmas dari hitungan hari menjadi sekali klik.

---

## 3. Daftar File Screenshot Portofolio (`screenshots/`)

Seluruh tangkapan layar sudah diambil langsung dari sistem produksi menggunakan data operasional nyata (**Posyandu Anggrek** & **Posyandu Kenanga**) dengan resolusi tajam:

| No | Nama File | Resolusi | Kegunaan di Website Portofolio |
| :--- | :--- | :---: | :--- |
| 0 | `00-cover-posyandugo-1200x675.png` | `1200 × 675` (16:9) | **Thumbnail Cover Utama** — Tampilan hero multi-layar (Desktop + Mobile Dashboard) di atas latar maroon khas PosyanduGo. |
| 1 | `01-landing-hero-desktop.png` | `2880 × 1800` (Retina) | **Landing Page Hero (Desktop)** — Tampilan halaman publik dengan preview mobile nyata di dalam frame iPhone. |
| 2 | `02-dashboard-admin-desktop.png` | `2880 × 1800` (Retina) | **Fitur 1: Dashboard Admin Posyandu** — KPI kehadiran balita 100%, kenaikan BB (N), sweeping, dan distribusi MBG. |
| 3 | `03-ekms-who-desktop.png` | `2880 × 1800` (Retina) | **Fitur 2: Kurva e-KMS Digital WHO** — Plotting Z-Score BB/U (`-0.25 SD`) dan grafik standar WHO Anthro 2006. |
| 4 | `04-spk-saw-mbg-desktop.png` | `2880 × 1800` (Retina) | **Fitur 3: SPK Rekomendasi Menu MBG (SAW)** — 5 bobot kriteria SAW dan urutan prioritas penerima (`Vi = 0.9059`). |
| 5 | `05-super-admin-supervisi-desktop.png` | `2880 × 1800` (Retina) | **Fitur 4: Portal Super Admin Puskesmas** — Supervisi multi-tenant lintas unit (Posyandu Anggrek & Posyandu Kenanga). |
| 6 | `06-mobile-dashboard.png` | `780 × 1460` (Mobile 2x) | **Responsivitas Mobile (Dashboard)** — Bukti UI responsif optimal untuk operasional kader lewat smartphone. |
| 7 | `07-mobile-spk-saw.png` | `780 × 1460` (Mobile 2x) | **Responsivitas Mobile (SPK SAW MBG)** — Tampilan mobile modul rekomendasi gizi SAW. |
