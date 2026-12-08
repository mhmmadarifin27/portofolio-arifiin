# Portfolio Data — TelusuriKost (WebGIS Pemetaan Kost Palembang)

## 1. Identitas Proyek

- **Judul Proyek:** TelusuriKost — Sistem Informasi Geografis Pemetaan Kost Palembang
- **Slug:** `telusurikost-webgis-palembang`
- **Ringkasan (Bahasa Indonesia):**  
  Aplikasi WebGIS interaktif berbasis Next.js dan Leaflet.js yang memetakan 154 lokasi kost terverifikasi (1.995 kamar) di 12 kecamatan Kota Palembang & sekitarnya. Dilengkapi filter multi-kriteria, analisis radius jarak terdekat (Haversine), peta kepadatan kanvas, dan ekspor data standar GIS (GeoJSON/CSV).
- **Summary (English):**  
  An interactive WebGIS application built with Next.js and Leaflet.js mapping 154 verified boarding house (kost) locations (1,995 rooms) across 12 districts in Palembang. Features multi-criteria filtering, Haversine radius buffer analysis, a custom canvas density heatmap, and open-standard GeoJSON/CSV data export.
- **Tech Stack Utama:**  
  `Next.js 15 (App Router)`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Leaflet.js`, `leaflet.markercluster`, `GeoJSON (EPSG:4326)`, `Node.js`
- **Link GitHub:** `https://github.com/mhmmadarifin27/gis-kost`
- **Link Live Demo:** *(Belum dideploy — berjalan lokal di `http://localhost:3000`)*

---

## 2. Penjelasan Lengkap (Siap Pakai untuk Portofolio)

## Overview
Pencarian tempat kost di Kota Palembang sering kali terkendala oleh data lokasi yang tersebar, format koordinat yang tidak seragam, serta sulitnya membandingkan harga dan jarak terhadap kampus atau pusat aktivitas secara visual. **TelusuriKost** hadir sebagai solusi Sistem Informasi Geografis berbasis web (WebGIS) yang mengintegrasikan dan membersihkan data survei lapangan dari dua kelas mahasiswa menjadi satu dataset GeoJSON terstandar (WGS84 / EPSG:4326) berisi **154 kost unik** dan **1.995 kamar**.

## Key Features
- **Peta Interaktif Multi-Basemap & Widget Lapisan:** Menampilkan seluruh titik kost berkode warna berdasarkan kategori (*Campuran*, *Putri*, *Putra*) dengan pilihan peta dasar *Esri Citra Satelit*, *OpenStreetMap*, dan *Esri World Street* melalui widget pemilih lapisan bergaya Google Maps di pojok kanan bawah.
- **Filter Multi-Kriteria & Quick Search:** Pencarian real-time berdasarkan nama kost, alamat, atau kecamatan, serta filter *pill dropdown* untuk tipe kost, rentang tarif bulanan, kecamatan, jumlah kamar minimum, dan pengurutan (*Nama A–Z*, *Termurah*, *Termahal*, *Kamar Terbanyak*, *Terdekat*).
- **Analisis Radius (Buffer) & Jarak Haversine:** Pengguna dapat memilih titik acuan dari daftar kampus/landmark Palembang, lokasi GPS perangkat, atau klik langsung di peta untuk menggambar lingkaran buffer (500 m – 5 km) dan mengurutkan kost terdekat secara akurat.
- **Peta Kepadatan & Marker Clustering:** Lapisan *Canvas Density Heatmap* kustom tanpa dependensi eksternal untuk memvisualisasikan zona konsentrasi kost, serta opsi pengelompokan marker (*clustering*) pada area padat.
- **Integrasi Google Maps & Ekspor Data SIG:** Setiap marker menyediakan tautan langsung ke *Info Tempat Google Maps* (foto, ulasan, Street View) dan *Rute Navigasi*, ditambah fitur unduh hasil filter dalam format `.geojson` dan `.csv`.
- **Halaman Metodologi (`/about`) & Kontak (`/contact`):** Menyajikan visualisasi statistik sebaran kost, transparansi pipeline pembersihan data spasial, peta mini kampus, serta formulir pelaporan pembaruan data kost.

## Architecture / Tech Highlights
- **Pipeline ETL & Pembersihan Data Spasial (`scripts/clean-data.mjs`):** Mengonversi data mentah Google Sheets menjadi GeoJSON standar dengan normalisasi format koordinat lokal Indonesia ke derajat desimal WGS84, perbaikan tanda minus Lintang Selatan, pembersihan parameter zoom URL, standarisasi tarif, serta deduplikasi 15 kost identik berdasarkan kedekatan koordinat dan alamat.
- **Arsitektur Tanpa Database (Static GeoJSON Repository):** Dataset berukuran ringan (~145 KB) dimuat langsung melalui abstraksi `src/lib/kost-repository.ts`, menghasilkan waktu muat instan tanpa latensi API maupun ketergantungan server database eksternal.
- **SSR-Safe Leaflet & Zero-Lag Overlay UI:** Komponen peta dimuat secara dinamis (`next/dynamic` dengan `ssr: false`), dilengkapi `ResizeObserver` dan sidebar *overlay* agar peta tidak terdorong atau berkedip saat panel dibuka-tutup.

## Impact / Use Case
Digunakan oleh mahasiswa dan perantau di Kota Palembang untuk menemukan hunian kost yang sesuai anggaran, kategori, dan jarak ke kampus secara cepat, sekaligus menjadi studi kasus implementasi WebGIS modern yang siap dievaluasi secara akademik maupun dibuka ulang di QGIS/ArcGIS.

---

## 3. Panduan Foto Screenshot yang Harus Diambil

Simpan hasil screenshot ke dalam folder `portfolio-telusurikost/screenshots/`:

1. **`01-cover-peta-utama.png` (Thumbnail Cover 16:9 / `1200x675px` atau `1920x1080px`)**  
   - **Tampilan:** Halaman utama `/` dalam kondisi panel kiri tertutup, menampilkan peta citra satelit Palembang penuh dengan pin kost berwarna, kotak *Keterangan Warna Kost* di kanan atas, dan widget *Lapisan* di kanan bawah.
2. **`02-filter-dan-popup-kost.png`**  
   - **Tampilan:** Halaman utama `/` dengan panel *Filter & Daftar Kost* terbuka di kiri (menunjukkan daftar kartu kost & dropdown filter) serta satu popup marker kost yang terbuka di peta.
3. **`03-analisis-radius-dan-kepadatan.png`**  
   - **Tampilan:** Halaman utama `/` dengan panel *Analisis Radius (Buffer)* aktif (lingkaran radius kuning di sekitar kampus/titik acuan) dan layer *Kepadatan* aktif.
4. **`04-halaman-tentang-metodologi.png`**  
   - **Tampilan:** Halaman `/about` yang menampilkan hero biru kartografi, 4 kartu KPI, dan grafik sebaran kost per kecamatan.
5. **`05-mobile-view.png` (Opsional — Responsif Mobile `390x844px`)**  
   - **Tampilan:** Halaman utama `/` pada mode mobile (DevTools `iPhone 12/14 Pro`) untuk menunjukkan tampilan responsif.
