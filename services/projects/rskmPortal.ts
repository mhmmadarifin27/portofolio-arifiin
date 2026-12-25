import { ProjectItem } from "@/common/types/projects";

export const rskmPortalProject: ProjectItem = {
  id: 15,
  title:
    "RSKM Prov. Sumsel — Eye Hospital Web Profile & Integrated 10-Module CMS",
  title_id:
    "Portal Web Profil & CMS RS Khusus Mata Provinsi Sumatera Selatan",
  slug: "portal-web-profil-rskm-sumsel",
  category: "Web Platform",
  role: "Full-Stack Web Developer",
  role_id: "Full-Stack Web Developer",
  year: "2026",
  description:
    "An institutional web profile portal and integrated Content Management System (CMS) for the South Sumatra Provincial Eye Hospital (RSKM), developed during an internship program. Delivers polyclinic directories, ophthalmologist schedules, real-time inpatient bed availability monitoring, a digital library, accessibility controls, and a 10-module admin dashboard.",
  description_id:
    "Aplikasi web profil instansi dan sistem manajemen konten (CMS) terpadu untuk RS Khusus Mata Provinsi Sumatera Selatan yang dikembangkan selama program magang. Menyediakan informasi layanan poliklinik, jadwal dokter spesialis mata, pemantauan ketersediaan tempat tidur rawat inap, perpustakaan digital, panel aksesibilitas mata, hingga dashboard admin 10 modul dalam satu platform responsif.",
  image: "/images/projects/rskm-sumsel/01-cover-beranda-desktop.png",
  link_demo: null,
  link_github: null,
  stacks: ["Laravel", "PHP", "TailwindCSS", "JavaScript", "Vite"],
  highlights: [
    "Eye Accessibility Panel (Font Size A-/A/A+ & High-Contrast Mode)",
    "11 Polyclinic Directories, 26 Ophthalmologists & Bed Availability Monitor",
    "10-Module Admin CMS + 5-Layout Dynamic Page Builder (Laravel 12)",
  ],
  highlights_id: [
    "Panel Aksesibilitas Mata (Ukuran Huruf A-/A/A+ & Mode Kontras Tinggi)",
    "11 Poliklinik, 26 Dokter Spesialis & Monitor Ketersediaan Tempat Tidur",
    "Admin CMS 10 Modul + Dynamic Page Builder 5 Tipe Layout (Laravel 12)",
  ],
  gallery: [
    {
      src: "/images/projects/rskm-sumsel/01-cover-beranda-desktop.png",
      title: "Interactive Hospital Homepage & Eye Accessibility Controls",
      title_id: "Beranda Interaktif RSKM & Panel Aksesibilitas Penglihatan",
      caption:
        "Institutional hero slider featuring KARS Paripurna highlights, direct doctor schedule CTA, and built-in visual accessibility controls (A-/A/A+ font scaling & High Contrast).",
      caption_id:
        "Hero slider beranda RSKM Prov. Sumsel dengan navigasi layanan, CTA jadwal dokter, serta panel aksesibilitas bawaan (A-/A/A+ & Kontras Tinggi).",
      device: "desktop",
    },
    {
      src: "/images/projects/rskm-sumsel/02-dokter-dan-jadwal-desktop.png",
      title: "Ophthalmologist Directory & Practice Schedules",
      title_id: "Direktori Dokter Spesialis Mata & Jadwal Praktik",
      caption:
        "Comprehensive directory covering 26 ophthalmologists and sub-specialists organized with clinic assignments and structured weekly schedules.",
      caption_id:
        "Halaman direktori 26 dokter spesialis dan subspesialis mata beserta pembagian poliklinik dan jadwal praktik terstruktur.",
      device: "desktop",
    },
    {
      src: "/images/projects/rskm-sumsel/03-ketersediaan-tempat-tidur-desktop.png",
      title: "Inpatient Bed Availability Monitoring",
      title_id: "Informasi Ketersediaan Tempat Tidur Rawat Inap",
      caption:
        "Transparent inpatient room capacity display showing total, occupied, and available beds per care class directly from the CMS database.",
      caption_id:
        "Tampilan transparansi kapasitas kamar rawat inap yang menampilkan jumlah tempat tidur total, terisi, dan tersedia secara real-time.",
      device: "desktop",
    },
    {
      src: "/images/projects/rskm-sumsel/04-perpustakaan-digital-desktop.png",
      title: "Digital Library & Official Public Documents",
      title_id: "Perpustakaan Digital & Publikasi Resmi RSKM",
      caption:
        "Searchable repository of hospital pocket books, eye health guides, research journals, and presentations with category filters and direct downloads.",
      caption_id:
        "Katalog buku saku, jurnal riset, panduan BPJS/pasien, dan materi presentasi kesehatan mata dengan filter kategori serta tombol unduh.",
      device: "desktop",
    },
    {
      src: "/images/projects/rskm-sumsel/05-login-admin-cms-desktop.png",
      title: "Admin CMS Authentication Gateway",
      title_id: "Gerbang Login Admin CMS Terintegrasi",
      caption:
        "Split-screen authentication portal granting hospital PR & IT staff role-based access (SUPER_ADMIN & ADMIN_BIASA) to the 10-module management dashboard.",
      caption_id:
        "Halaman login panel administrasi berbasis peran (SUPER_ADMIN & ADMIN_BIASA) untuk mengelola seluruh konten portal rumah sakit.",
      device: "desktop",
    },
    {
      src: "/images/projects/rskm-sumsel/06-beranda-mobile.png",
      title: "Mobile Responsive Homepage & Quick Doctor Search",
      title_id: "Tampilan Beranda Mobile & Widget Cari Dokter Cepat",
      caption:
        "Mobile-adaptive landing page delivering clean typography, responsive hero carousel, and an instant doctor & polyclinic search widget.",
      caption_id:
        "Layout mobile responsif pada halaman beranda dengan hero slider adaptif dan widget pencarian dokter berdasarkan layanan poliklinik.",
      device: "mobile",
    },
  ],
  is_show: true,
  is_featured: true,
  content: `## Overview

As a provincial eye-care referral center, **RS Khusus Mata (RSKM) Provinsi Sumatera Selatan** needed a modern public information portal that patients can navigate effortlessly while enabling internal hospital staff to update content without touching source code.

Designed and built during an internship as a comprehensive web profile & Content Management System (CMS) prototype using **Laravel 12** and **Tailwind CSS v4**, this platform unifies polyclinic services, ophthalmologist schedules, inpatient bed availability, eye-health education, and public complaint handling in a fast, accessible interface.

## Key Features

- **Interactive Homepage & Visual Accessibility Panel:** Dynamic CMS-managed hero slider, quick doctor finder widget, featured services, and built-in **visual accessibility controls** (\`A- / A / A+\` font sizing and **High Contrast** mode) tailored for visually impaired visitors.
- **Polyclinic Directory & Ophthalmologist Schedules:** Showcases 11 specialized eye clinics alongside a searchable directory of 26 ophthalmologists and sub-specialists with structured daily schedules.
- **Inpatient Bed Availability Monitoring:** Transparent capacity page presenting total, occupied, and available beds per care class directly from the database.
- **Digital Library & Official Publications:** Downloadable catalog of hospital pocket books, patient guides, journals, and institutional presentations filtered by document category.
- **Patient Feedback & Newsletter System:** Structured "Contact Us" complaint/suggestion form synced to the admin panel with status tracking (\`unread\`, \`read\`, \`replied\`) plus newsletter subscriptions.
- **10-Module Admin CMS & Dynamic Page Builder:** Role-based dashboard (\`SUPER_ADMIN\`, \`ADMIN_BIASA\`) managing News/Articles, Digital Library, Feedback, Doctors, Polyclinics, Bed Capacity, Board of Directors, Hero Slides, Monthly Schedules, Subscribers, and a **5-layout Dynamic Page Builder** (\`standard\`, \`split\`, \`grid\`, \`facilities\`, \`contact\`).

## Architecture / Tech Highlights

- **Modular MVC Architecture (Laravel 12):** Clean separation between public controllers (\`HomeController\`, \`ClinicController\`, \`LibraryController\`, \`FeedbackController\`, \`PageController\`) and protected admin controllers (\`DashboardController\`, \`AuthController\`).
- **Dynamic CMS Catch-All Routing:** Uses dynamic \`/{slug}\` resolution in \`PageController\` to render database-driven layout templates while injecting live relational datasets for \`dokter-kami\`, \`tempat-tidur\`, and \`jajaran-direksi\`.
- **JSON-Casted Relational Schema:** Structured 10-table schema storing flexible datasets such as doctor schedules (\`doctors.schedule\`), clinic facilities (\`clinics.facilities\`), and page galleries (\`pages.grid_images\`).
- **Lightweight Reactive UI:** Server-rendered Blade templates styled with **Tailwind CSS v4** via **Vite 7**, paired with **Alpine.js 3** and **SweetAlert2** for snappy modals, filters, and notifications without heavy SPA overhead.

## Impact & Use Case

- **Patients & General Public:** Provides 24/7 self-service access to specialist schedules, bed availability, and eye-care publications with visual accessibility support.
- **Hospital PR & IT Staff:** Eliminates manual developer dependency through a unified 10-module CMS and serves as a modern UI/UX & technical architecture reference for the institution.`,
  content_id: `## Ringkasan Proyek

**Rumah Sakit Khusus Mata (RSKM) Provinsi Sumatera Selatan** sebagai rumah sakit rujukan kesehatan mata membutuhkan portal informasi publik yang modern, mudah dinavigasi pasien, dan mudah diperbarui oleh tim internal rumah sakit tanpa harus mengubah kode sumber.

Proyek ini dirancang dan dibangun selama program magang sebagai rancangan sistem web profil sekaligus Content Management System (CMS) mandiri menggunakan **Laravel 12** dan **Tailwind CSS v4**. Tujuannya adalah menyatukan seluruh informasi layanan kesehatan mata—mulai dari profil poliklinik, jadwal dokter spesialis, ketersediaan kamar rawat inap, edukasi kesehatan mata, hingga layanan pengaduan pasien—ke dalam satu antarmuka yang cepat, bersih, dan responsif.

## Fitur Utama

- **Beranda Interaktif & Panel Aksesibilitas Mata:** Carousel banner dinamis yang dikelola dari dashboard, widget pencarian dokter cepat, ringkasan layanan poliklinik, serta **panel aksesibilitas bawaan** (\`A- / A / A+\` pengatur ukuran huruf & mode **Kontras Tinggi**) yang sangat relevan bagi pengunjung dengan gangguan penglihatan.
- **Direktori Poliklinik & Jadwal Dokter Spesialis:** Menyajikan 11 layanan poliklinik beserta fasilitasnya serta direktori 26 dokter spesialis & subspesialis mata lengkap dengan jadwal praktik terstruktur.
- **Monitoring Ketersediaan Tempat Tidur Rawat Inap:** Halaman transparansi kapasitas rawat inap yang menampilkan total tempat tidur, jumlah terisi, dan jumlah tersedia per kelas kamar langsung dari database.
- **Perpustakaan Digital & Publikasi Resmi:** Katalog dokumen publik (buku saku, jurnal, panduan pasien, presentasi) dilengkapi filter kategori, deskripsi, serta fitur unduh dokumen langsung.
- **Layanan Pengaduan Pasien & Newsletter:** Formulir kritik, saran, dan aduan masyarakat yang terhubung ke dashboard admin dengan pelacakan status (\`unread\`, \`read\`, \`replied\`), dilengkapi fitur berlangganan newsletter.
- **Admin CMS Dashboard Terintegrasi (10 Modul CRUD):** Panel administrasi berbasis peran (\`SUPER_ADMIN\` dan \`ADMIN_BIASA\`) untuk mengelola Berita, Perpustakaan Digital, Pengaduan, Dokter & Jadwal, Poliklinik, Tempat Tidur, Direksi, Hero Slides, Jadwal Bulanan, Subscribers, serta **Dynamic Page Builder** dengan 5 tipe layout (\`standard\`, \`split\`, \`grid\`, \`facilities\`, \`contact\`).

## Arsitektur & Sorotan Teknis

- **Arsitektur MVC Modular (Laravel 12):** Pemisahan tanggung jawab rapi antara controller publik (\`HomeController\`, \`ClinicController\`, \`LibraryController\`, \`FeedbackController\`, \`PageController\`) dan controller manajemen terproteksi (\`DashboardController\`, \`AuthController\`).
- **Dynamic CMS Routing:** Menggunakan *catch-all route* (\`/{slug}\`) di \`PageController\` yang secara dinamis merender halaman dari database berdasarkan tipe layout sambil menyuntikkan data khusus untuk \`dokter-kami\`, \`tempat-tidur\`, dan \`jajaran-direksi\`.
- **Skema Database Terstruktur dengan JSON Casting:** Memanfaatkan 10 tabel dengan kolom JSON untuk data semi-terstruktur seperti \`doctors.schedule\`, \`clinics.facilities\`, \`pages.grid_images\`, dan \`pages.facilities_data\`.
- **Frontend Ringan & Modern:** Menggabungkan SSR Blade, **Tailwind CSS v4** via **Vite 7**, reaktivitas ringan **Alpine.js 3**, serta notifikasi **SweetAlert2** lengkap dengan unggahan media dan dokumen terintegrasi.

## Dampak & Manfaat

- **Pasien & Masyarakat Umum:** Mempermudah akses mandiri terhadap jadwal dokter spesialis, informasi kamar rawat inap, dan edukasi kesehatan mata secara cepat kapan saja.
- **Tim Humas & IT Rumah Sakit:** Mengurangi ketergantungan pembaruan manual melalui CMS 10 modul sekaligus menjadi prototipe referensi UI/UX dan arsitektur portal resmi instansi.`,
};
