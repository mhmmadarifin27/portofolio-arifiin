import { ProjectItem } from "@/common/types/projects";

export const sitamaProject: ProjectItem = {
  id: 13,
  title:
    "SITAMA — Visitor & K3 Safety Management System (PLN Indonesia Power UBP Keramasan)",
  title_id:
    "SITAMA — Sistem Informasi Tamu & Keamanan (PLN Indonesia Power UBP Keramasan)",
  slug: "sitama-pln-keramasan",
  category: "Web Platform",
  role: "Full-Stack Web Developer",
  role_id: "Full-Stack Web Developer",
  year: "2025",
  description:
    "A multi-role web application for visitor management, Occupational Health & Safety (K3) verification, and Personal Protective Equipment (APD) inventory tracking built for PT PLN Indonesia Power UBP Keramasan. Digitizes end-to-end guest workflows from front-gate registration and K3 approval to lobby confirmation and real-time checkout tracking.",
  description_id:
    "Aplikasi web manajemen tamu, verifikasi keselamatan kerja (K3), dan inventaris Alat Pelindung Diri (APD) berbasis multi-role untuk lingkungan pembangkit listrik PT PLN Indonesia Power UBP Keramasan. Mendigitalisasi alur registrasi pos gerbang depan, persetujuan Unit K3, konfirmasi pos lobi, hingga pencatatan checkout secara terintegrasi dan real-time.",
  image: "/images/projects/sitama/01-cover-landing.png",
  link_demo: null,
  link_github: "https://github.com/mhmmadarifin27/sitama",
  stacks: [
    "Laravel",
    "PHP",
    "MySql",
    "TailwindCSS",
    "JavaScript",
    "CSS",
    "Vite",
  ],
  highlights: [
    "4-Role RBAC Workflow (Admin, K3 Safety Unit, Front Gate & Lobby Security)",
    "Real-Time On-Site Visitor KPIs, Multi-Stage Approval & Checkout Tracking",
    "Proactive PPE (APD) Stock Monitoring with Low-Inventory Alerts (≤ 5 Units)",
  ],
  highlights_id: [
    "Alur Kerja Multi-Role 4 Unit (Admin, Unit K3, Satpam Depan & Satpam Lobi)",
    "KPI Kunjungan Real-Time, Antrean Verifikasi Berlapis & Tracking Checkout",
    "Manajemen Inventaris APD Proaktif dengan Indikator Stok Menipis (≤ 5 Unit)",
  ],
  gallery: [
    {
      src: "/images/projects/sitama/01-cover-landing.png",
      title: "Corporate Landing Page — PLN IP UBP Keramasan",
      title_id: "Landing Page SITAMA — PT PLN Indonesia Power UBP Keramasan",
      caption:
        "Informative corporate homepage featuring an interactive hero slider, SITAMA service overview, plant gallery, and unified single-login gateway.",
      caption_id:
        "Halaman beranda korporat dengan hero slider interaktif, profil layanan SITAMA, galeri unit pembangkit, serta akses tombol Login tunggal.",
      device: "desktop",
    },
    {
      src: "/images/projects/sitama/02-dashboard-admin.png",
      title: "Administrator Dashboard — Live KPIs & PPE Stock Monitor",
      title_id:
        "Dashboard Administrator — KPI Live, Aktivitas Tamu & Monitor Stok APD",
      caption:
        "PLN-themed operational dashboard displaying live visitor KPIs, active on-site guest tracking, recent visit logs, and APD stock progress indicators.",
      caption_id:
        "Dashboard operasional bertema PLN yang menampilkan kartu KPI live, tamu aktif di lokasi, aktivitas kunjungan terbaru, dan monitor stok APD.",
      device: "desktop",
    },
    {
      src: "/images/projects/sitama/03-input-data-tamu.png",
      title: "Front-Gate Visitor Registration & Lanyard Assignment",
      title_id: "Formulir Registrasi Tamu & Kunjungan Pos Gerbang Depan",
      caption:
        "Structured 2-column guest check-in form capturing NIK, institution, entry collateral, lanyard ID, arrival time, and visit purpose.",
      caption_id:
        "Formulir registrasi tamu 2-kolom untuk pencatatan NIK, instansi, jaminan masuk, nomor lanyard, jam kedatangan, serta keperluan kunjungan.",
      device: "desktop",
    },
    {
      src: "/images/projects/sitama/04-permohonan-lobi-k3.png",
      title: "Lobby & K3 Safety Verification Queue",
      title_id: "Antrean Verifikasi Permohonan Kunjungan Lobi & Unit K3",
      caption:
        "Synchronized approval queue enabling K3 safety officers and lobby security to approve or reject visitor requests with live status pills.",
      caption_id:
        "Tabel antrean verifikasi bagi Unit K3 dan Satpam Lobi dengan lencana status (Disetujui, Menunggu, Ditolak) serta aksi Approve/Reject instan.",
      device: "desktop",
    },
    {
      src: "/images/projects/sitama/05-kelola-apd.png",
      title: "Personal Protective Equipment (APD) Inventory Management",
      title_id: "Manajemen Inventaris & Stok Alat Pelindung Diri (APD)",
      caption:
        "Admin CRUD module for tracking safety gear quantities, equipment conditions, and automated low-stock visual warnings.",
      caption_id:
        "Modul pengelolaan stok dan kondisi Alat Pelindung Diri (APD) lengkap dengan peringatan visual otomatis saat stok tersisa ≤ 5 unit.",
      device: "desktop",
    },
  ],
  is_show: true,
  is_featured: true,
  content: `## Overview

Managing visitor access inside a vital national power generation facility demands strict physical security and **Occupational Health & Safety (K3)** compliance. Previously, guest registration, entry permit checks, and **Personal Protective Equipment (APD)** lending across the front gate, K3 unit, and main building lobby were prone to fragmented manual records and delayed cross-post coordination.

**SITAMA (Visitor & Security Information System)** was built for **PT PLN Indonesia Power UBP Keramasan** as a centralized digital platform. It connects **4 operational roles** (**Administrator**, **K3 Safety Unit**, **Front-Gate Security**, and **Lobby Security**) in a single integrated workflow—from arrival check-in and safety clearance to lobby confirmation and final checkout.

## Key Features

- **Unified Single Login & Role-Based Access Control (RBAC):** Centralized \`/login\` gateway that automatically authenticates user roles (\`admin\`, \`k3\`, \`satpamdepan\`, \`satpamlobi\`) via \`Auth::attempt\` with legacy staff-table fallback, routing each officer directly to their protected dashboard via \`RoleMiddleware\`.
- **Real-Time Role-Specific Operational Dashboards:** Powered by \`DashboardStatsService\`, each unit views live KPIs including today's total visits, currently active on-site guests, pending K3/Lobby verification queues, low APD stock alerts, and recent visitor activity tables.
- **Front-Gate Guest Registration, Lanyard & Checkout Tracking:** Structured check-in form recording guest identity (NIK, institution, collateral, lanyard number, check-in time, and visit purpose) that automatically dispatches approval queues to K3 and Lobby posts, complete with checkout timestamping and multi-filter history search.
- **Synchronized K3 Safety & Lobby Verification Queues:** Dedicated approval interfaces for the K3 Unit and Lobby Security to *Approve* or *Reject* visit requests with instant cross-dashboard status synchronization.
- **PPE (APD) Inventory & Officer Management (Admin):** Full CRUD for managing safety equipment stock, tracking gear condition, triggering visual low-stock warnings (\`≤ 5\` units), and administering staff accounts across all operational units.
- **PLN IP UBP Keramasan Corporate Landing Page:** Public-facing portal with an interactive hero slider, SITAMA service profile, informational menus, photo gallery, and official unit contact channels.

## Architecture / Tech Highlights

- **Clean Service Layer Architecture:** Business logic and live dashboard aggregations are encapsulated inside \`app/Services/DashboardStatsService.php\`, keeping controllers lean and maintainable.
- **Modular Blade & Custom CSS Design System:** All 9 operational sub-menus inherit a unified \`layouts/dashboard.blade.php\` master template with reusable partials (\`sidebar\`, \`topbar\`, \`stat-card\`, \`status-badge\`) and modular stylesheets (\`tokens.css\`, \`layout.css\`, \`components.css\`, \`forms.css\`) bundled via **Vite** and **Tailwind CSS**.
- **Transactional Relational Database Design:** Structured Eloquent ORM relationships (\`TabelTamu\`, \`TabelKunjungan\`, \`TabelKonfirmasi\`, \`TabelKonfirmasiK3\`, \`TabelApd\`, \`TabelLanyard\`, \`TabelPeminjamanApd\`) wrapped in \`DB::transaction\` blocks during guest registration to guarantee data integrity.
- **Hybrid Authentication & Reproducible Seeders:** Combines standard Laravel session security (\`session()->regenerate()\`, \`remember_token\`) with legacy table compatibility, backed by \`DatabaseSeeder\` and \`DummySitamaSeeder\` for instant 4-role staging setup.

## Impact / Use Case

- **Primary Users:** Front-gate security (*Satpam Depan*), main lobby security (*Satpam Lobi*), Occupational Health & Safety officers (*Unit K3*), and system *Administrators* at PT PLN Indonesia Power UBP Keramasan.
- **Operational Impact:** Eliminates manual coordination bottlenecks between security posts, provides instant on-site visitor visibility for emergency readiness, ensures proactive PPE stock availability, and centralizes audit-ready visitor history.`,
  content_id: `## Ringkasan Proyek

Pengelolaan kunjungan tamu di area objek vital nasional seperti unit pembangkit listrik membutuhkan pengawasan keamanan dan standar **Keselamatan & Kesehatan Kerja (K3)** yang ketat. Sebelumnya, pencatatan tamu, pengecekan izin masuk, serta peminjaman **Alat Pelindung Diri (APD)** rentan tercecer dan sulit dipantau secara lintas unit antara pos gerbang depan, Unit K3, dan lobi utama.

**SITAMA (Sistem Informasi Tamu & Keamanan)** dikembangkan untuk **PT PLN Indonesia Power UBP Keramasan** sebagai solusi digital terpusat. Aplikasi ini menghubungkan **4 peran operasional utama** (**Administrator**, **Unit K3**, **Satpam Depan**, dan **Satpam Lobi**) dalam satu alur kerja terpadu mulai dari registrasi kedatangan hingga tamu keluar dari area pembangkit.

## Fitur Utama

- **Unified Single Login & Role-Based Access Control (RBAC):** Satu pintu login terpadu (\`/login\`) yang secara otomatis mendeteksi peran pengguna (\`admin\`, \`k3\`, \`satpamdepan\`, \`satpamlobi\`) melalui \`Auth::attempt\` dan fallback tabel legacy, lalu mengarahkan langsung ke dashboard masing-masing dengan proteksi \`RoleMiddleware\`.
- **Dashboard Operasional Real-Time per Role:** Setiap unit mendapatkan KPI live melalui \`DashboardStatsService\`: jumlah kunjungan hari ini, tamu aktif di lokasi, antrean verifikasi K3/Lobi, indikator stok APD menipis, serta tabel aktivitas kunjungan terbaru.
- **Registrasi Tamu, Lanyard & Checkout (Satpam Depan):** Formulir input identitas tamu (NIK, instansi, jaminan masuk, lanyard, jam masuk, keperluan) yang otomatis membuat antrean verifikasi ke Unit K3 dan Lobi, dilengkapi fitur pencatatan waktu keluar (*checkout*) serta filter rekap pencarian berdasarkan nama, NIK, instansi, dan tanggal.
- **Verifikasi Keselamatan K3 & Konfirmasi Lobi:** Unit K3 dan Satpam Lobi memiliki halaman antrean permohonan kunjungan masing-masing untuk melakukan persetujuan (*Approve*) atau penolakan (*Reject*) yang statusnya langsung tersinkronisasi di seluruh dashboard.
- **Manajemen Inventaris APD & Petugas (Administrator):** Admin dapat menambah, mengubah, memantau kondisi, serta menghapus stok APD (dengan indikator peringatan visual untuk stok \`≤ 5\` unit), sekaligus mengelola akun petugas untuk seluruh unit kerja.
- **Landing Page Korporat PLN IP UBP Keramasan:** Halaman beranda informatif dengan hero slider interaktif, profil singkat layanan SITAMA, menu informasi, galeri, serta kontak resmi dan media sosial unit.

## Arsitektur & Sorotan Teknis

- **Clean Service Layer:** Logika agregasi statistik dashboard dipisahkan ke \`app/Services/DashboardStatsService.php\` sehingga \`DashboardController\` tetap tipis dan mudah dirawat.
- **Modular Blade & CSS Architecture:** Seluruh tampilan dashboard dan 9 halaman sub-menu mewarisi satu master layout (\`resources/views/layouts/dashboard.blade.php\`) dengan komponen partial (\`sidebar\`, \`topbar\`, \`stat-card\`, \`status-badge\`) serta CSS modular (\`tokens.css\`, \`layout.css\`, \`components.css\`, \`forms.css\`) yang di-bundle dengan **Vite** dan **Tailwind CSS**.
- **Relasi Database Terstruktur & Transaksional:** Menggunakan relasi Eloquent (\`TabelTamu\`, \`TabelKunjungan\`, \`TabelKonfirmasi\`, \`TabelKonfirmasiK3\`, \`TabelApd\`, \`TabelLanyard\`, \`TabelPeminjamanApd\`) dan transaksi database (\`DB::transaction\`) saat registrasi tamu agar konsistensi data lintas pos tetap terjaga.
- **Hybrid Authentication & Reproducible Seeders:** Mendukung tabel \`users\` standar Laravel (dengan \`username\`, \`role\`, \`remember_token\`, dan \`session()->regenerate()\`) sambil tetap kompatibel dengan tabel petugas lama, serta dilengkapi \`DatabaseSeeder\` dan \`DummySitamaSeeder\` untuk simulasi 4 role instan.

## Dampak & Manfaat Nyata

- **Pengguna Utama:** Petugas keamanan gerbang depan (*Satpam Depan*), petugas keamanan gedung utama (*Satpam Lobi*), tim Keselamatan & Kesehatan Kerja (*Unit K3*), dan *Administrator* PT PLN Indonesia Power UBP Keramasan.
- **Manfaat Operasional:** Mempercepat koordinasi persetujuan tamu antar pos tanpa komunikasi manual yang rawan terlewat, memberikan visibilitas instan terhadap jumlah tamu aktif di area pembangkit (*on-site tracking*) untuk kesiapsiagaan darurat, memastikan stok APD terpantau proaktif, serta mempermudah audit riwayat kunjungan.`,
};
