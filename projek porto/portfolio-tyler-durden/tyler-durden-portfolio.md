# Portfolio Package: TYLER DURDEN | Project Mayhem

---

## 1. Identitas Proyek

- **Judul Proyek:** TYLER DURDEN — Streetwear Catalog & Interactive Brand Journal
- **Slug:** `tyler-durden-streetwear-astro`
- **Ringkasan (Bahasa Indonesia):**
  Website katalog streetwear bertema *Project Mayhem* dengan 60 produk terkurasi, filter kategori & tag interaktif, keranjang belanja persisten berbasis `localStorage` dengan checkout langsung ke WhatsApp, serta halaman jurnal naratif interaktif. Dibangun ulang dengan Astro, React, dan Tailwind CSS v4 untuk performa statis yang sangat cepat dan struktur komponen modular.
- **Ringkasan (English):**
  A *Project Mayhem*-inspired streetwear catalog and interactive editorial brand journal featuring 60 curated products, category and tag filtering, a persistent `localStorage` shopping cart with direct WhatsApp checkout, and an interactive storyboard timeline. Re-architected with Astro, React, and Tailwind CSS v4 for ultra-fast static delivery and clean modular components.
- **Tech Stack Utama:**
  - Astro 5 (Static Site Generation & Islands Architecture)
  - React 19 (Interactive UI Islands)
  - TypeScript 5
  - Tailwind CSS v4 (`@tailwindcss/vite`)
  - Lucide React (Iconography)
  - Web Storage API (`localStorage` cart persistence) & WhatsApp Deep Link Checkout (`wa.me`)
- **Link GitHub:** `https://github.com/mhmmadarifin27/tylerdurden.git`
- **Link Live Demo:** *(Belum dikonfigurasi di repo — siap di-deploy langsung ke Vercel, Netlify, atau Cloudflare Pages dari folder `dist/`)*

---

## 2. Penjelasan Lengkap (Markdown Siap Pakai)

## Overview

**TYLER DURDEN | Project Mayhem** adalah aplikasi web *brand storefront* dan *editorial lookbook* yang menggabungkan pengalaman belanja streetwear dengan storytelling bergaya sinematik gelap (*dark gritty aesthetic*). Proyek ini awalnya dibuat untuk mengeksplorasi perpaduan desain editorial yang kuat dengan alur pemesanan produk yang ringkas tanpa backend e-commerce yang berat.

Untuk memaksimalkan kecepatan akses awal (*First Contentful Paint*), efisiensi bundle, serta variasi teknologi dalam portofolio, proyek ini dimigrasikan dari Next.js ke **Astro** dengan pemisahan data dan komponen UI secara modular. Hasilnya adalah situs statis berkecepatan tinggi yang tetap kaya interaksi pada bagian katalog, modal detail produk, keranjang belanja, dan papan cerita (*storyboard*) sejarah brand.

## Key Features

1. **Interactive Product Catalog (60 Curated Items):**
   Menampilkan 60 produk yang terbagi ke dalam 6 kategori (`jackets`, `tees`, `boots`, `jerseys`, `accessories`, `pants`) dan 3 label kurasi (`new`, `essential`, `limited`), lengkap dengan horizontal auto-scrolling slider, kontrol navigasi kiri/kanan, serta indikator progres gulir.
2. **Product Detail Quick-View Modal:**
   Modal detail produk interaktif dengan 3 tab informasi (*Concept*, *Specs*, dan *Directive*), pemilih ukuran (`S`, `M`, `L`, `XL`), pengatur kuantitas, serta perhitungan subtotal otomatis sebelum ditambahkan ke keranjang.
3. **Persistent Shopping Cart & Direct WhatsApp Checkout:**
   Drawer keranjang belanja yang menyimpan item secara otomatis di `localStorage`, menghitung total harga dalam USD sekaligus konversi estimasi Rupiah (`IDR`), dan memformat ringkasan pesanan + data pengiriman langsung ke pesan WhatsApp (`wa.me`).
4. **Interactive Brand Journal & Storyboard (`/journal`):**
   Halaman editorial khusus yang menampilkan narasi sejarah, filosofi, dan misi brand dalam format *Interactive Storyboard* (Bab 01–04) dengan navigasi tab interaktif dan galeri visual responsif.
5. **Thematic Modals, Newsletter Terminal & Toast Feedback:**
   Dilengkapi modal *The Manifesto* (8 aturan Project Mayhem), *Space Monkey ID* (easter egg kartu keanggotaan), *Visit The Compound* (info lokasi & jam operasional), form langganan newsletter bergaya terminal, serta notifikasi *toast* real-time untuk setiap aksi pengguna.

## Architecture / Tech Highlights

- **Astro Static Generation + React Islands:** Menggunakan `astro` dengan mode output `static` untuk menghasilkan HTML murni (`/index.html` dan `/journal/index.html`) yang cepat dimuat, sambil menghidrasi komponen interaktif menggunakan `@astrojs/react`.
- **Modular Component & Data Separation:** Memisahkan seluruh data produk (`src/data/products.ts`) dan data cerita (`src/data/chapters.ts`) dari lapisan UI, serta mengekstrak komponen bersama (`Footer.tsx`, `SiteModals.tsx`, `CartDrawer.tsx`, `ProductModal.tsx`, `ManifestoModal.tsx`) sehingga Vite otomatis memecah shared chunk (`SiteModals`) antar halaman.
- **Tailwind CSS v4 via Vite Plugin:** Menggunakan integrasi resmi `@tailwindcss/vite` dengan custom theme tokens (`--font-bebas`, `--font-serif`, `--font-sans`), animasi marquee kustom, dan scrollbar gelap yang konsisten.
- **Zero-Backend Commerce Flow:** Memanfaatkan `localStorage` untuk persistensi keranjang belanja di sisi klien dan WhatsApp URL encoding untuk checkout instan tanpa perlu mengelola server pembayaran atau database eksternal.

## Impact / Use Case

- **Target Pengguna:** Brand fashion independen, UMKM streetwear, kolektor merchandise, maupun studio kreatif yang ingin memadukan *brand storytelling* kuat dengan alur pemesanan langsung via WhatsApp.
- **Manfaat Nyata:** Memberikan pengalaman katalog produk yang cepat, responsif di desktop maupun mobile, biaya hosting nol (bisa di-deploy sebagai static site gratis), serta mempermudah konversi pelanggan langsung ke chat admin WhatsApp dengan format pesanan yang sudah terstruktur rapi.

---

## 3. Panduan / Daftar Foto Screenshot yang Harus Diambil

Simpan seluruh hasil screenshot ke folder `portfolio-tyler-durden/screenshots/` dengan penamaan berikut:

| No | Nama File | Halaman / Tampilan | Ukuran / Resolusi | Fokus Visual yang Ditampilkan |
| :- | :--- | :--- | :--- | :--- |
| 1 | `01-tyler-durden-cover.png` | **Cover / Thumbnail Utama** (`/`) | **1200 × 675 px (16:9 Landscape)** | Bagian Hero *"YOU ARE NOT YOUR KHAKIS"*, navbar transparan dengan logo *TYLER DURDEN*, dan tombol CTA *"EXPLORE THE MAYHEM"*. |
| 2 | `02-tyler-durden-catalog.png` | **Katalog Produk & Filter** (`/#catalog`) | **1440 × 900 px (Desktop)** | Filter kategori (`All`, `Jackets`, `Tees`, `Boots`, `Jerseys`, `Accessories`, `Pants`), filter tag, dan deretan kartu produk streetwear. |
| 3 | `03-tyler-durden-product-modal.png` | **Quick-View Modal & Cart** (`/`) | **1440 × 900 px (Desktop)** | Klik *"Quick View"* pada produk pertama (*Paper Street Jacket*) sehingga tampil gambar produk, tab *Concept/Specs/Directive*, pemilih ukuran `S/M/L/XL`, dan tombol *Dispatch Item*. *(Opsional: tambahkan juga `03b-tyler-durden-cart.png` saat Cart Drawer + form WhatsApp Checkout terbuka).* |
| 4 | `04-tyler-durden-journal.png` | **Interactive Journal Storyboard** (`/journal`) | **1440 × 900 px (Desktop)** | Navigasi tab *BAB 01–04* dan kartu narasi *Pertemuan di Pesawat & Insomnia* beserta frame gambar historisnya. |
| 5 | `05-tyler-durden-mobile.png` | **Tampilan Responsif Mobile** (`/`) | **390 × 844 px (Mobile)** | Tampilan mobile hero/katalog atau mobile drawer untuk menunjukkan responsivitas antarmuka di layar smartphone. |

### Cara Mengambil Screenshot Lokal
1. Jalankan server lokal di terminal:
   ```powershell
   npm run dev
   ```
2. Buka `http://localhost:4321` (dan `http://localhost:4321/journal`) di browser.
3. Gunakan DevTools Device Toolbar (`Ctrl + Shift + M`) untuk mengatur dimensi tepat (`1200x675`, `1440x900`, dan `390x844`) lalu ambil screenshot (*Capture screenshot*).
