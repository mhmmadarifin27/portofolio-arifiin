import { ProjectItem } from "@/common/types/projects";

export const sigudaProject: ProjectItem = {
  id: 14,
  title:
    "SIGUDA — Warehouse & Inventory Management System (PLN Indonesia Power UBP Keramasan)",
  title_id:
    "SIGUDA — Sistem Informasi Gudang (PLN Indonesia Power UBP Keramasan)",
  slug: "siguda-pln-keramasan",
  category: "Web Platform",
  role: "Full-Stack Web Developer",
  role_id: "Full-Stack Web Developer",
  year: "2026",
  description:
    "A full-stack warehouse and inventory management web application built for PT PLN Indonesia Power UBP Keramasan, streamlining incoming material tracking, multi-item requisition (SPB) approval workflows, multi-year stock control cards, and print-ready monthly stock opname reports in real time.",
  description_id:
    "Aplikasi manajemen persediaan material dan ATK berbasis web untuk PT PLN Indonesia Power UBP Keramasan yang mengotomatiskan pencatatan barang masuk, pengajuan & persetujuan Surat Permintaan Barang (SPB), kartu kendali lintas tahun, hingga cetak laporan stock opname secara real-time.",
  image: "/images/projects/siguda-pln/01-cover-dashboard.png",
  link_demo: null,
  link_github: null,
  stacks: [
    "Nuxt.js",
    "Vue.js",
    "TypeScript",
    "TailwindCSS",
    "Supabase",
    "PostgreSql",
  ],
  highlights: [
    "19 Modular Nuxt 3 Nitro REST APIs + Supabase PostgreSQL & Auth",
    "Multi-Item Requisition (SPB) Approval Flow & Official Letterhead Print",
    "Auto-Rollover Multi-Year Stock Control Cards & Excel CSV Stock Opname",
  ],
  highlights_id: [
    "19 Endpoint Nitro REST API Modular + Supabase PostgreSQL & Auth",
    "Alur Pengajuan & Verifikasi SPB Multi-Item + Cetak Kop Surat Resmi",
    "Kartu Kendali Lintas Tahun Auto-Rollover & Export CSV Stock Opname",
  ],
  gallery: [
    {
      src: "/images/projects/siguda-pln/01-cover-dashboard.png",
      title: "Executive Warehouse Dashboard & 6-Month Mutation Analytics",
      title_id: "Dashboard Eksekutif Gudang & Grafik Arus Mutasi 6 Bulan",
      caption:
        "Real-time inventory KPIs (registered items, available units, low-stock alerts, pending SPB approvals), 6-month inbound vs outbound chart, and header notifications.",
      caption_id:
        "Ringkasan KPI real-time (total jenis barang, stok tersedia, peringatan stok menipis, SPB menunggu verifikasi), grafik mutasi 6 bulan, dan notifikasi langsung.",
      device: "desktop",
    },
    {
      src: "/images/projects/siguda-pln/02-login-desktop.png",
      title: "PLN Indonesia Power Split-Screen Authentication Gateway",
      title_id: "Halaman Login Split-Screen — PLN Indonesia Power UBP Keramasan",
      caption:
        "Role-based Supabase Auth login screen featuring official PLN Indonesia Power branding alongside an aerial photograph of the UBP Keramasan power plant.",
      caption_id:
        "Halaman autentikasi berbasis peran (Supabase Auth) dengan identitas resmi PLN Indonesia Power dan foto udara asli pembangkit UBP Keramasan.",
      device: "desktop",
    },
    {
      src: "/images/projects/siguda-pln/03-data-barang.png",
      title: "Unified Material & Stationery Master Catalog",
      title_id: "Data Master Barang — Katalog Material & ATK PLN",
      caption:
        "Searchable inventory catalog with category/stock-status filters, minimum stock thresholds, baseline stock adjustments, and pagination.",
      caption_id:
        "Katalog material dan ATK terpadu lengkap dengan filter kategori, indikator status stok (Aman/Menipis/Habis), batas minimum, serta paginasi.",
      device: "desktop",
    },
    {
      src: "/images/projects/siguda-pln/04-pengeluaran-spb.png",
      title: "Multi-Item Requisition (SPB) Verification & Print Queue",
      title_id: "Pengeluaran & Verifikasi Surat Permintaan Barang (SPB)",
      caption:
        "End-to-end requisition table allowing warehouse admins to approve or reject department requests with automatic stock ledger updates and print-ready SPB sheets.",
      caption_id:
        "Tabel pengajuan dan verifikasi SPB antar bidang dengan status Menunggu, Disetujui, dan Ditolak, pembaruan stok otomatis, serta cetak dokumen SPB resmi.",
      device: "desktop",
    },
    {
      src: "/images/projects/siguda-pln/05-laporan-persediaan.png",
      title: "Monthly Inventory Recap & Stock Opname Reporting",
      title_id: "Laporan Persediaan Bulanan & Berita Acara Stock Opname",
      caption:
        "Automated monthly summary of opening balances, purchases, transfers, disbursements, and closing stock with one-click print reports and Excel CSV export.",
      caption_id:
        "Rekapitulasi otomatis Saldo Awal, Pembelian, Transfer Masuk, Pengeluaran, dan Saldo Akhir per bulan lengkap dengan cetak Berita Acara dan Export CSV.",
      device: "desktop",
    },
    {
      src: "/images/projects/siguda-pln/06-mobile-login.png",
      title: "Responsive Mobile Login — Aerial Plant Banner",
      title_id: "Tampilan Login Mobile Responsif — Banner UBP Keramasan",
      caption:
        "Mobile-first authentication layout displaying the UBP Keramasan aerial banner cleanly above the login card without horizontal overflow.",
      caption_id:
        "Tata letak login mobile yang menampilkan banner foto udara PLN UBP Keramasan secara proporsional di atas kartu login tanpa horizontal overflow.",
      device: "mobile",
    },
    {
      src: "/images/projects/siguda-pln/07-mobile-dashboard.png",
      title: "Responsive Mobile Warehouse Dashboard",
      title_id: "Dashboard Gudang Mobile Responsif",
      caption:
        "Touch-friendly mobile dashboard with collapsible navigation drawer, quick inbound/SPB shortcuts, and stacked real-time KPI cards.",
      caption_id:
        "Dashboard mobile ramah sentuh dengan menu navigasi geser, pintasan catat barang masuk & verifikasi SPB, serta kartu KPI vertikal.",
      device: "mobile",
    },
  ],
  is_show: true,
  is_featured: true,
  content: `## Overview

Managing technical materials, occupational safety (K3) gear, power plant spare parts, and office stationery inside a power generation facility demands accurate, transparent, and auditable stock records. Manual ledgers or disconnected spreadsheets frequently cause inventory discrepancies, slow down cross-department requisition approvals, and complicate monthly Stock Opname and Control Card reporting.

**SIGUDA (Warehouse Information System)** was engineered for **PT PLN Indonesia Power UBP Keramasan** as an integrated digital inventory platform connecting **Warehouse Administrators** and **Requesting Staff / Divisions** in a single workflow—from goods receipt and multi-item requisition (SPB) verification to low-stock alerts and official letterhead document printing.

## Key Features

- **Executive Dashboard & Real-Time Notifications:** Displays live inventory KPIs (total registered SKUs, total available stock, low/out-of-stock alerts, and pending SPB count), a 6-month inbound vs. outbound bar chart, recent SPB tables, and an instant notification bell in the header.
- **Unified Master Data Management:** Full CRUD for Material/Stationery Items (including item photos, minimum stock thresholds, and baseline stock adjustments), plus centralized management for Categories, Units, Storage Locations, and Divisions/PICs.
- **Inbound Goods & Multi-Item Requisition (SPB) Workflow:** Supports recording multiple items inside a single document. Staff submit requisitions in *Pending* status while Warehouse Admins *Approve* or *Reject* requests with automatic ledger recalculation and official letterhead printing (**Danantara Indonesia & PLN Indonesia Power**).
- **Multi-Year Stock Control Cards (Auto-Rollover):** Automatically computes annual opening balances from prior-year cumulative mutations and retains zero-balance items that had activity during the active year, complete with print-ready official layouts.
- **Monthly Inventory & Stock Opname Reports:** Automated monthly ledger breakdown (Opening Balance, Purchases, Incoming Transfers, Disbursements, Closing Balance) paired with auto-formatted Stock Opname minutes, direct printing, and **Excel-ready CSV export**.
- **Role-Based Authentication & User Administration (Supabase Auth):** Distinct access controls for *Administrators* and *PLN Staff* with global route guards, user lifecycle management, and direct password reset/updates via Supabase Auth.

## Architecture / Tech Highlights

- **Modular Nuxt 3 Architecture (< 500 Lines per File):** All 74 source files are cleanly separated by domain (\`pages/\`, \`layouts/\`, \`components/\`, \`composables/\`, \`middleware/\`, \`server/api/\`, \`server/utils/\`, \`types/\`, \`utils/\`) for long-term maintainability.
- **Nitro Server REST API & Supabase Integration:** 19 dedicated Nitro endpoints split by HTTP verb (\`.get.ts\`, \`.post.ts\`, \`.put.ts\`, \`.delete.ts\`) securely leveraging \`SUPABASE_SERVICE_ROLE_KEY\` server-side for database mutations, foreign-key sanitization (\`sanitizeBarangFK\`), and Supabase Auth administration.
- **Consistent Stock Ledger Formula (\`stok_baseline\`):** Stock calculations combine \`stok_baseline + total_masuk - total_keluar_approved\`, ensuring manual baseline adjustments remain intact across recalculations.
- **Responsive Corporate UI (Desktop & Mobile):** Clean White × PLN Blue (\`#0066B3\`) × Yellow (\`#FFD100\`) design system featuring an accordion sidebar, drop-up profile card, and zero-overflow mobile layouts (\`375px–390px\`).

## Impact / Use Case

- **Warehouse Administrators:** Dramatically reduces monthly reconciliation time, eliminates manual spreadsheet calculation errors, and prints official Goods Receipts, SPBs, Stock Control Cards, and Stock Opname minutes directly from live data.
- **PLN UBP Keramasan Staff & Divisions:** Enables self-service stock lookup and transparent multi-item material requisitions with clear approval status tracking.
- **Unit Management:** Provides immediate visibility into 6-month consumption trends and early warnings for critical materials approaching minimum stock levels.`,
  content_id: `## Ringkasan Proyek

Pengelolaan gudang material teknik, perlengkapan K3, sparepart pembangkit, dan alat tulis kantor (ATK) di lingkungan unit pembangkitan listrik membutuhkan pencatatan stok yang akurat, transparan, dan mudah diaudit. Pencatatan manual atau spreadsheet terpisah sering memicu selisih saldo, keterlambatan verifikasi permintaan barang antar bidang, serta kesulitan saat menyusun Kartu Kendali dan Berita Acara Stock Opname bulanan.

**SIGUDA (Sistem Informasi Gudang)** dibangun untuk **PT PLN Indonesia Power UBP Keramasan** sebagai platform inventaris terpadu yang menghubungkan **Admin Gudang** dan **Pegawai/Bidang Pemohon** dalam satu alur kerja digital — mulai dari penerimaan barang, pengajuan & verifikasi SPB, pemantauan batas stok minimum, hingga cetak dokumen resmi berkop surat perusahaan.

## Fitur Utama

- **Dashboard Eksekutif & Notifikasi Real-Time:** Menampilkan ringkasan KPI (total jenis barang, total stok, peringatan stok menipis/habis, dan jumlah SPB menunggu persetujuan), grafik batang arus mutasi 6 bulan terakhir (Masuk vs Keluar), tabel SPB terbaru, serta lonceng notifikasi langsung di header.
- **Manajemen Master Data Terpadu:** Pengelolaan Data Barang (dengan foto material, batas stok minimum, dan penyesuaian stok manual berbasis *stock baseline*), serta CRUD terpusat untuk Kategori, Satuan, Lokasi Penyimpanan, dan Daftar Bidang/Penanggung Jawab.
- **Alur Transaksi Masuk & Surat Permintaan Barang (SPB) Multi-Item:** Mendukung pencatatan multi-barang dalam satu dokumen. Pegawai dapat mengajukan SPB yang berstatus *Menunggu*, sementara Admin Gudang dapat memverifikasi (*Setujui* / *Tolak*) dengan pembaruan stok otomatis dan cetak SPB / Bukti Penerimaan berkop surat resmi **Danantara Indonesia & PLN Indonesia Power**.
- **Kartu Kendali Persediaan Lintas Tahun (Auto-Rollover):** Menghitung saldo awal tahun secara otomatis dari akumulasi mutasi tahun sebelumnya dan tetap menampilkan barang bersaldo 0 apabila memiliki riwayat mutasi pada tahun berjalan, lengkap dengan tampilan cetak resmi.
- **Laporan Persediaan Bulanan & Stock Opname:** Rekapitulasi otomatis Saldo Awal, Pembelian, Transfer Masuk, Pengeluaran, dan Saldo Akhir per bulan/tahun, dilengkapi teks Berita Acara Stock Opname (tanggal terbilang otomatis), cetak dokumen, dan **Export CSV** siap buka di Excel.
- **Autentikasi & Manajemen User Terpusat (Supabase Auth):** Sistem login berbasis peran (*Administrator* dan *Pegawai PLN*) dengan proteksi rute global, manajemen tambah/edit/nonaktifkan akun, serta ubah/reset kata sandi langsung ke Supabase Auth.

## Arsitektur & Sorotan Teknis

- **Arsitektur Modular Nuxt 3 (< 500 Baris per File):** Seluruh 74 file sumber dipecah bersih per domain (\`pages/\`, \`layouts/\`, \`components/\`, \`composables/\`, \`middleware/\`, \`server/api/\`, \`server/utils/\`, \`types/\`, \`utils/\`) sehingga mudah dipelihara dan dikembangkan.
- **Nitro Server API & Integrasi Supabase:** 19 endpoint Nitro terpisah per metode HTTP (\`.get.ts\`, \`.post.ts\`, \`.put.ts\`, \`.delete.ts\`) menggunakan \`SUPABASE_SERVICE_ROLE_KEY\` secara aman di sisi server untuk operasi database, validasi foreign key otomatis (\`sanitizeBarangFK\`), dan administrasi Supabase Auth.
- **Konsistensi Ledger Stok (\`stok_baseline\`):** Perhitungan stok menggabungkan \`stok_baseline + total_masuk - total_keluar_approved\`, memastikan penyesuaian stok manual tidak tertimpa saat kalkulasi ulang mutasi.
- **Desain Korporat Responsif (Desktop & Mobile):** Palet bersih Putih × Biru PLN (\`#0066B3\`) × Kuning (\`#FFD100\`) dengan sidebar accordion dropdown, kartu profil drop-up, serta layout mobile (\`375px–390px\`) bebas horizontal overflow termasuk banner foto PLN Keramasan di halaman login.

## Dampak & Manfaat Nyata

- **Admin Gudang & Pengelola Persediaan:** Menghemat waktu rekapitulasi bulanan, meminimalkan human error perhitungan stok, dan langsung mencetak Bukti Penerimaan, SPB, Kartu Kendali, serta Berita Acara Stock Opname tanpa mengetik ulang di Excel/Word.
- **Pegawai / Bidang Pemohon (UBP Keramasan):** Dapat mengecek ketersediaan stok material/ATK secara mandiri dan mengajukan permintaan barang (SPB) secara transparan dengan status persetujuan yang jelas.
- **Manajemen Unit (KPB / Manager):** Memperoleh visibilitas cepat terhadap tren pemakaian barang 6 bulan terakhir serta peringatan dini material yang mendekati batas stok minimum.`,
};
