# Data Portofolio Proyek — PayoCatet

Dokumen ini disusun dari analisis menyeluruh repositori **PayoCatet** agar dapat langsung dimasukkan ke website portofolio Next.js (atau dikirim langsung ke agent portofolio).

---

## 1. Identitas Proyek

- **Judul Proyek:** PayoCatet — Aplikasi Pencatat Keuangan Pribadi & Scan Nota Offline
- **Slug:** `payocatet`
- **Ringkasan (Bahasa Indonesia):**
  PayoCatet adalah aplikasi mobile pencatat keuangan pribadi berbasis Flutter dan Supabase yang dirancang agar pengguna dapat mencatat pemasukan dan pengeluaran harian dalam kurang dari 10 detik. Dilengkapi fitur Scan Nota OCR on-device (offline), target tabungan, transaksi rutin otomatis, grafik statistik bulanan, notifikasi pengingat lokal, serta 6 tema warna dinamis dengan Mode Gelap.
- **Ringkasan (Bahasa Inggris):**
  PayoCatet is a cross-platform personal finance mobile application built with Flutter and Supabase, designed to record daily income and expenses in under 10 seconds. It features on-device offline receipt OCR scanning, savings goal tracking, automated recurring transactions, interactive monthly spending analytics, local scheduled reminders, and 6 dynamic color themes with Dark Mode.
- **Tech Stack Utama:**
  - **Mobile & UI:** Flutter, Dart (SDK `^3.14.0`), Material 3 (`material_ui`)
  - **State Management:** Provider (`ChangeNotifier`, `Selector`, `ChangeNotifierProxyProvider`)
  - **Backend & Database:** Supabase (`supabase_flutter`), PostgreSQL, Row Level Security (RLS), PL/pgSQL Triggers & Atomic RPC
  - **On-Device AI / OCR:** Google ML Kit Text Recognition (`google_mlkit_text_recognition`), Image Picker (`image_picker`)
  - **Data Visualization:** `fl_chart` (Donut / Pie Chart & breakdown kategori)
  - **Local Notifications & Storage:** `flutter_local_notifications`, `timezone`, `flutter_timezone`, `shared_preferences`
  - **Testing & Quality:** `flutter_test` (35 unit & widget tests), `flutter_lints`
- **Link GitHub:** `https://github.com/mhmmadarifin27/Payocatet`
- **Link Live Demo:** *Belum dipublikasikan secara publik (aplikasi mobile Android APK; dapat ditambahkan tautan rilis APK GitHub Releases atau Google Play saat tersedia).*

---

## 2. Penjelasan Lengkap (Markdown Siap Pakai)

```markdown
## Overview

Banyak orang kesulitan melacak ke mana perginya uang harian karena aplikasi pencatat keuangan umumnya terlalu rumit, lambat saat dibuka, atau memerlukan terlalu banyak langkah untuk mencatat satu transaksi kecil. **PayoCatet** hadir untuk menyelesaikan masalah tersebut dengan pendekatan pencatatan super cepat (*under 10 seconds*) dalam satu genggaman tangan.

Aplikasi ini menggabungkan kemudahan input cepat (kalkulator & keyboard QWERTY bawaan serta pemindaian struk belanja otomatis secara offline) dengan kekuatan sinkronisasi cloud yang aman berbasis **Supabase PostgreSQL**, sehingga pengguna dapat memantau arus kas, target tabungan, jadwal transaksi rutin, hingga analisis pengeluaran bulanan secara real-time.

## Key Features

1. **Catat Transaksi Cepat (< 10 Detik) dengan Kalkulator & Keyboard Bawaan**
   Bottom sheet satu tangan yang dilengkapi kalkulator ekspresi bawaan (`+`, `-`, `×`, `÷`), keyboard catatan QWERTY khusus tanpa lag, auto-format nominal Rupiah, pilihan metode pembayaran (*Tunai*, *QRIS / E-Wallet*, *Transfer*), dan stempel waktu otomatis (`dd MMM yyyy • HH:mm`).
2. **Scan Nota Otomatis (On-Device OCR — 100% Gratis & Offline)**
   Menggunakan **Google ML Kit Text Recognition** dengan rekonstruksi baris visual 2D berbasis *bounding box*, normalisasi typo OCR, pemetaan nama badan usaha Indonesia (*Indomaret*, *Alfamart*, dll.), verifikasi matematika `Tunai − Kembalian`, serta *review sheet* dengan pilihan kandidat nominal 1-ketuk.
3. **Target Tabungan (Savings Goals) Terintegrasi Arus Kas**
   Pengguna dapat membuat beberapa target tabungan (mis. dana darurat atau pembelian barang), melakukan setor/tarik dana yang opsional tersinkron langsung ke arus kas utama, melihat persentase progres, serta rekomendasi setoran harian menuju tenggat waktu.
4. **Aktivitas, Pencarian, Filter Lengkap & Halaman Detail Transaksi**
   Riwayat transaksi dikelompokkan berdasarkan tanggal dengan fitur pencarian teks dan filter multi-kriteria (tipe, kategori, rentang tanggal, metode pembayaran). Mengetuk transaksi membuka halaman **Detail Transaksi** bergaya struk yang rapi dengan tombol Edit, Hapus (beserta konfirmasi & *Undo*), dan informasi referensi lengkap.
5. **Statistik Visual & Transaksi Rutin Otomatis**
   Grafik donat interaktif (`fl_chart`) untuk membandingkan proporsi kategori pengeluaran/pemasukan serta rata-rata harian per bulan, dipadukan dengan penjadwalan **Transaksi Rutin** (Harian, Mingguan, Bulanan, Tahunan) yang memproses tagihan jatuh tempo secara otomatis tanpa duplikasi.
6. **Pengingat Lokal Nyata, 6 Tema Warna Dinamis & Mode Gelap**
   Dilengkapi kotak masuk notifikasi berbasis data nyata (tanpa notifikasi fiktif), jadwal pengingat harian/H-1 rutin/H-3 tenggat tabungan menggunakan `flutter_local_notifications`, serta 6 palet warna tema (*Merah Koral*, *Kuning Emas*, *Ungu Royal*, *Pink Sakura*, *Hijau Zamrud*, *Teal Sage*) dan Mode Gelap dengan *curved sliding bottom navbar*.

## Architecture / Tech Highlights

- **Clean Layered Architecture & Repository Pattern:** Memisahkan logika bisnis (`FinanceProvider`, `AuthProvider`, `NotificationProvider`, `ThemeProvider`) dari akses data melalui abstraksi `FinanceRepository` dengan dua implementasi (`SupabaseFinanceRepository` untuk produksi dan `LocalFinanceRepository` untuk mode lokal/pengujian otomatis).
- **Keamanan Database Berbasis Row Level Security (RLS):** Seluruh tabel PostgreSQL (`categories`, `transactions`, `recurring_transactions`, `savings_goals`, `savings_entries`, `user_settings`) diamankan dengan kebijakan RLS berbasis `auth.uid() = user_id`, dilengkapi *database trigger* otomatis (`handle_new_user`) untuk menyemai 24 kategori bawaan saat pengguna mendaftar serta *unique partial index* anti-duplikat transaksi rutin.
- **2D Spatial Receipt Reconstruction Engine:** Mengubah blok teks ML Kit yang sering terpecah antar-kolom pada struk thermal menjadi baris visual sejajar berdasarkan koordinat `Rect` (`centerY` dan `left`), meningkatkan akurasi ekstraksi total dan kategori secara signifikan tanpa biaya API eksternal.
- **Dynamic Theme System & Smooth UI Engineering:** Memanfaatkan `ThemeExtension<AppAccentTheme>` dengan `lerp` halus dan caching `ThemeData` untuk 6 palet warna (Light & Dark), *custom painter* pada *curved sliding dock navbar*, serta optimasi performa keyboard agar bebas lag.
- **Automated Testing:** Mencakup **35 unit & widget tests** (`test/finance_logic_test.dart` dan `test/widget_test.dart`) yang memverifikasi logika formatter, parser struk OCR 2D, perhitungan tanggal kabisat transaksi rutin, logika tabungan, jadwal notifikasi, hingga alur UI end-to-end.

## Impact / Use Case

- **Target Pengguna:** Mahasiswa, pekerja muda, freelancer, dan individu yang ingin membangun kebiasaan mencatat keuangan harian tanpa ribet dan tanpa biaya langganan.
- **Manfaat Nyata:**
  - Memangkas waktu pencatatan transaksi harian dari beberapa menit menjadi di bawah 10 detik (atau cukup foto struk belanja).
  - Memberikan visibilitas penuh terhadap kebocoran pengeluaran bulanan melalui grafik kategori dan riwayat ber-timestamp otomatis.
  - Membantu pengguna lebih disiplin menabung dan tidak melewatkan tagihan rutin lewat pengingat terjadwal dan progres target yang terukur.
```

---

## 3. Daftar Screenshot Portofolio (Sudah Tersedia di `screenshots/`)

Seluruh screenshot resolusi tajam sudah disiapkan langsung di folder `portfolio-payocatet/screenshots/` sehingga siap langsung diunggah ke website portofolio Next.js kamu:

| No | Nama File | Ukuran & Rasio | Kegunaan di Portofolio | Deskripsi / Alt Text |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `screenshots/01-cover-thumbnail-16x9.png` | `1200 × 675` (16:9 Landscape) | **Thumbnail Cover Utama** | Tampilan PayoCatet Beranda (tema Kuning Emas) di dalam bingkai Pixel 10 dengan latar kode Flutter — ideal sebagai kartu cover utama di halaman proyek Next.js. |
| 2 | `screenshots/02-beranda-dashboard-mobile.png` | `900 × 2000` (Mobile Portrait) | **Screenshot Fitur 1 — Beranda & Navbar** | Dashboard Beranda lengkap: ringkasan Saldo, Masuk/Keluar, 4 Aksi Cepat, 8 ikon kategori ilustrasi, kartu transaksi dengan timestamp otomatis, dan *curved sliding navbar*. |
| 3 | `screenshots/03-login-modern-mobile.png` | `900 × 2000` (Mobile Portrait) | **Screenshot Fitur 2 — Autentikasi Modern** | Halaman Login & Daftar dengan header gradasi bertema + efek garis cahaya, kartu bawah melengkung, segmented toggle `Masuk \| Daftar`, dan validasi inline. |
| 4 | `screenshots/04-scan-nota-ocr-16x9.png` | `1200 × 675` (16:9 Landscape) | **Screenshot Fitur 3 — Scan Nota OCR** | Demo langsung pemindaian struk digital (*Fore Coffee E-Receipt*) menggunakan kamera untuk ekstraksi total, toko, metode QRIS, dan kategori otomatis secara offline. |
| 5 | `screenshots/05-tabungan-dark-mode-16x9.png` | `1200 × 675` (16:9 Landscape) | **Screenshot Fitur 4 — Tabungan & Dark Mode** | Halaman Target Tabungan dalam **Mode Gelap + Tema Merah Koral**, menampilkan total tabungan terkumpul, progres target, serta tombol Setor/Tarik cepat. |

### Rekomendasi Tambahan Opsional (Jika Ingin Menambah Galeri Lebih Lengkap)
Jika suatu saat kamu ingin menambah 2 slide ekstra dari HP langsung:
- **Halaman Statistik (Donut Chart `fl_chart`):** Menunjukkan grafik cincin proporsi pengeluaran bulanan & rincian kategori.
- **Form Catat + Kalkulator Bawaan / Review Sheet Scan Nota:** Menunjukkan keypad kalkulator warna tema & pilihan kandidat nominal 1-ketuk.
