import { ProjectItem } from "@/common/types/projects";

export const foodQualityCertificationProject: ProjectItem = {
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
};
