import { ProjectItem } from "@/common/types/projects";

export const payoCatetProject: ProjectItem = {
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
  image: "/images/projects/payocatet/00-cover-payocatet-dual.png",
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
      src: "/images/projects/payocatet/01-cover-mobile.png",
      title: "PayoCatet Overview Showcase",
      title_id: "Pratinjau Utama PayoCatet",
      caption:
        "PayoCatet mobile dashboard in Golden Yellow theme showcasing instant balance visibility and Flutter engineering craft.",
      caption_id:
        "Tampilan utama PayoCatet dalam tema Kuning Emas yang menampilkan ringkasan saldo cepat dan arsitektur Flutter.",
      device: "mobile",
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
      src: "/images/projects/payocatet/04-scan-nota-ocr-mobile.png",
      title: "Offline On-Device Receipt OCR",
      title_id: "Scan Nota OCR Offline (On-Device)",
      caption:
        "Live receipt scan using Google ML Kit 2D bounding-box reconstruction to extract store name, total amount, QRIS method, and category offline.",
      caption_id:
        "Pemindaian struk digital dengan rekonstruksi baris 2D Google ML Kit untuk mengekstrak toko, total, metode QRIS, dan kategori secara offline.",
      device: "mobile",
    },
    {
      src: "/images/projects/payocatet/05-tabungan-dark-mode-mobile.png",
      title: "Savings Goals & Dark Mode Theme",
      title_id: "Target Tabungan & Mode Gelap",
      caption:
        "Savings goals interface rendered in Dark Mode + Coral Red palette with progress indicators and one-tap deposit/withdraw actions.",
      caption_id:
        "Halaman Target Tabungan dalam Mode Gelap + Tema Merah Koral dengan bar progres target dan aksi Setor/Tarik cepat.",
      device: "mobile",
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
};
