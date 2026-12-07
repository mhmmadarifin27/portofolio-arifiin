# Portofolio Proyek — PT Food Quality Certification (LSHACCP Portal)

---

## 1. Identitas Proyek

- **Judul Proyek:** PT Food Quality Certification — Portal Web & Sistem Manajemen Sertifikasi HACCP
- **Slug:** `food-quality-certification-haccp`
- **Ringkasan (Bahasa Indonesia):**
  Platform web resmi dan sistem manajemen layanan sertifikasi keamanan pangan HACCP berbasis standar **SNI CXC 1:1969** untuk PT Food Quality Certification. Mencakup profil lembaga dwibahasa (ID/EN), formulir pengajuan sertifikasi online bertiket otomatis, portal unggah berkas pra-audit berkapasitas besar, kanal keluhan & banding, serta dashboard admin terproteksi.
- **Summary (English):**
  An official web platform and HACCP food safety certification management portal compliant with **SNI CXC 1:1969** for PT Food Quality Certification. Features a bilingual (ID/EN) institutional showcase, ticketed online certification applications, a high-capacity pre-audit document upload portal, an impartiality complaints & appeals channel, and a secured admin dashboard.
- **Tech Stack Utama:**
  - **Next.js 16** (App Router, Turbopack, Route Handlers, Metadata/Sitemap/Manifest/Robots)
  - **React 19**
  - **TypeScript 5**
  - **Tailwind CSS v4** (`@tailwindcss/postcss`, `clsx`, `tailwind-merge`, `class-variance-authority`)
  - **Lucide React**
  - **Supabase** (`@supabase/supabase-js` + PostgreSQL)
  - **IndexedDB & LocalStorage** (Hybrid client-side persistence & large binary document storage)
  - **Node.js Crypto** (HMAC-SHA256 signed `HttpOnly` session cookie authentication)
  - **Vercel** (Deployment & Keepalive endpoint)
- **Link GitHub:** https://github.com/mhmmadarifin27/fqhaccpcertification-web
- **Link Live Demo:** https://www.foodqualitycertification.id *(Vercel mirror: https://fqhaccpcertification.vercel.app)*

---

## 2. Penjelasan Lengkap (Markdown Siap Pakai)

## Overview

Industri pengolahan pangan dan jasa boga di Indonesia membutuhkan proses sertifikasi **HACCP (Hazard Analysis and Critical Control Point)** berbasis **SNI CXC 1:1969** yang transparan, terdokumentasi rapi, dan mudah diakses oleh pelaku usaha skala UMKM hingga industri besar. Sebelumnya, pengajuan permohonan sertifikasi, pengumpulan berkas pra-audit (GHP/GMP & HACCP Plan), serta pengelolaan data auditor dan keluhan klien masih berjalan manual melalui email atau pesan terpisah.

Proyek ini dibangun sebagai **portal web resmi dan sistem manajemen sertifikasi digital** bagi **PT Food Quality Certification**. Aplikasi ini menyatukan profil kelembagaan, panduan alur sertifikasi, pendaftaran sertifikasi online, pengunggahan dokumen pra-audit, kanal pengaduan/banding, serta panel administrator dalam satu platform web modern yang cepat, responsif, dan ramah SEO.

## Key Features

1. **Bilingual Institutional Showcase & SEO-Ready Pages (ID / EN)**
   Halaman beranda, profil lembaga (*Tentang Kami*, *Visi & Misi*, *Struktur Organisasi* dengan lightbox HD, *Tim Expert & Auditor* 14 personel dengan modal CV detail, *Komitmen Independensi*), *Alur Sertifikasi 7 Tahap*, FAQ interaktif, galeri dokumentasi terfilter, dan peta lokasi kantor—seluruhnya mendukung pergantian bahasa Indonesia/Inggris secara instan.

2. **Pendaftaran Sertifikasi Online & Unduhan Template Resmi**
   Formulir pengajuan sertifikasi HACCP yang mencakup 4 sektor ruang lingkup industri pangan (*Produk Bakeri*, *Garam, rempah, sup, saus, salad, produk protein*, *Pangan Olahan untuk Keperluan Gizi Khusus*, dan *Jasa Boga / Pelayanan Pangan / SPPG*), dilengkapi generator nomor tiket registrasi otomatis (`HACCP-2026-XXXX`) serta unduhan langsung template Word (`.docx`) *Surat Permohonan* dan *Formulir Permohonan Sertifikasi Sistem HACCP*.

3. **Portal Pra-Audit Pendaftaran & Unggah Berkas HACCP (`SNI CXC 1:1969`)**
   Pemohon dapat mencari data pendaftaran menggunakan email/nomor WhatsApp PIC untuk mengisi biodata secara otomatis, membaca panduan kelengkapan dokumen Bagian 1 (GHP/GMP) & Bagian 2 (Rencana HACCP & 7 Prinsip), lalu mengunggah berkas audit (`.pdf`, `.docx`, `.zip` hingga 25 MB) dengan nomor tiket dokumen otomatis (`DOC-2026-XXXX`).

4. **Kanal Resmi Keluhan dan Banding (*Impartiality Channel*)**
   Halaman khusus bagi klien atau pemohon untuk mengajukan **Keluhan** layanan/audit maupun **Banding** atas keputusan sertifikasi secara online lengkap dengan lampiran bukti pendukung (maks. 10 MB) dan penerbitan nomor tiket pelacakan (`KEL-...` / `BND-...`).

5. **Dashboard Admin Terproteksi (Multi-Modul Manajemen)**
   Panel administrator (`/admin`) untuk memantau ringkasan statistik dan mengelola 5 modul utama secara terpusat: **Permohonan Sertifikasi** (filter sektor/status, detail & update status), **Berkas Audit HACCP** (preview inline PDF/file & unduh berkas), **Keluhan & Banding** (update status kajian, catatan internal, tindak lanjut cepat WhatsApp/Email), **Kelola Pegawai / Tim Auditor** (CRUD profil & pas foto terkompresi), serta **Kelola Galeri Foto**.

6. **Integrasi Komunikasi Cepat & Responsivitas Penuh**
   Tombol konsultasi WhatsApp interaktif dengan label otomatis berkala, notifikasi toast real-time, serta tata letak adaptif dari layar mobile hingga desktop.

## Architecture / Tech Highlights

- **Server-Side HMAC-SHA256 Admin Authentication (`lib/adminAuth.ts` & `app/api/admin/*`)**: Autentikasi admin tidak mengandalkan `localStorage`/`sessionStorage` semata, melainkan menggunakan signed token **HMAC-SHA256** dengan verifikasi *timing-safe* (`crypto.timingSafeEqual`) yang disimpan di cookie `HttpOnly`, `SameSite=Lax`, `Secure` (di produksi) berdurasi 8 jam, diverifikasi melalui endpoint `/api/admin/login`, `/api/admin/session`, dan `/api/admin/logout`.
- **Hybrid Persistence Architecture (`lib/db/*`)**: Menggunakan **Supabase (PostgreSQL)** sebagai *single source of truth* untuk data permohonan sertifikasi (`sertifikasi`), tim auditor (`pegawai`), dan galeri (`galeri`), dilengkapi mekanisme *graceful fallback* ke `localStorage` serta **IndexedDB (`lib/db/fileStorage.ts`)** khusus untuk menyimpan payload file biner berukuran besar (>25 MB) tanpa menabrak batas kuota 5 MB `localStorage`.
- **Modular App Router & Performance Optimization**: Memanfaatkan Next.js 16 App Router dengan *code splitting* via `next/dynamic` untuk section *below-the-fold*, optimasi gambar (`next/image`), optimasi font (`next/font/google` — `Inter` & `Outfit`), serta kompresi foto sisi klien sebelum unggah (`lib/db/fileUtils.ts`).
- **Technical SEO & Reliability**: Dilengkapi metadata OpenGraph & Twitter Cards, `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, serta endpoint `/api/keepalive` untuk menjaga ketersediaan koneksi Supabase pada deployment serverless Vercel.

## Impact / Use Case

- **Target Pengguna:**
  1. **Pelaku Usaha & Industri Pangan (UMKM, Pabrik Pangan, Katering/SPPG)** yang ingin mendaftar sertifikasi HACCP, mengunduh template dokumen resmi, mengunggah berkas pra-audit, maupun mengajukan keluhan/banding.
  2. **Tim Operasional, Manajer Mutu, dan Auditor PT Food Quality Certification** yang membutuhkan panel terpadu untuk memverifikasi permohonan, meninjau dokumen audit, dan memperbarui profil tim serta dokumentasi publik.
- **Manfaat Nyata:**
  - Memangkas proses administrasi awal sertifikasi melalui formulir online bertiket dan template dokumen standar siap unduh.
  - Meningkatkan kredibilitas kelembagaan melalui transparansi struktur organisasi, profil 14 personel/auditor, alur sertifikasi visual, serta saluran keluhan & banding yang terukur.
  - Mempermudah tim internal mengelola konten website dan data pemohon secara mandiri tanpa perlu mengubah kode sumber.

---

## 3. Daftar Foto Screenshot (Tersimpan di `screenshots/`)

Seluruh screenshot telah diambil langsung dari build produksi aplikasi dengan resolusi tajam dan tersimpan di folder `portfolio-food-quality-certification/screenshots/`:

| No | Nama Berkas | Ukuran | Halaman / Fitur | Kegunaan di Portofolio |
|---|---|---|---|---|
| 1 | `01-cover-landing-desktop-16x9.png` | `1200 × 675` (16:9) | Beranda (`/`) — Hero, Navigasi & Bar Kepercayaan | **Thumbnail Cover Utama** |
| 2 | `02-alur-sertifikasi-desktop.png` | `1440 × 900` | Alur Sertifikasi (`/alur-sertifikasi`) — Diagram SOP HD | Screenshot Fitur Alur & Proses |
| 3 | `03-pendaftaran-haccp-desktop.png` | `1440 × 900` | Portal Pendaftaran HACCP (`/info/berkas-haccp`) — Panduan SNI CXC 1:1969 & Template Unduhan | Screenshot Fitur Portal Pra-Audit |
| 4 | `04-keluhan-banding-desktop.png` | `1440 × 900` | Keluhan dan Banding (`/info/keluhan-banding`) — Kanal Imparsialitas & Form Online | Screenshot Fitur Transparansi & Tiket |
| 5 | `05-tim-auditor-desktop.png` | `1440 × 900` | Tim Expert & Auditor (`/profile/tim`) — Grid 14 Personel & Profil | Screenshot Kredibilitas Lembaga |
| 6 | `06-admin-portal-desktop.png` | `1440 × 900` | Portal Login Admin (`/admin`) — Autentikasi Cookie HMAC | Screenshot Keamanan & Dashboard Admin |
| 7 | `07-landing-mobile.png` | `500 × 900` | Beranda Mobile (`/`) — Tampilan Responsif Smartphone | Screenshot Responsivitas Mobile |
