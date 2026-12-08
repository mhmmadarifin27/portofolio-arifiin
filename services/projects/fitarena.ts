import { ProjectItem } from "@/common/types/projects";

export const fitArenaProject: ProjectItem = {
  id: 5,
  title: "FitArena — Public Sports Facility Booking UI/UX",
  title_id: "FitArena — Desain UI/UX Portal Reservasi Fasilitas Olahraga Publik",
  slug: "fitarena-uiux-sports-booking",
  category: "UI/UX Design",
  role: "UI/UX Designer (A2V Team)",
  role_id: "UI/UX Designer (Tim A2V)",
  year: "2026",
  description:
    "Mobile UI/UX case study and interactive Figma prototype for FitArena—a public digital service portal designed to bring real-time schedule transparency, online reservation, digital payments, and QR E-Ticketing to government-owned sports facilities in Palembang & South Sumatra.",
  description_id:
    "Studi kasus desain UI/UX mobile dan prototipe interaktif Figma untuk FitArena—portal layanan publik digital yang menghadirkan transparansi jadwal real-time, reservasi online, pembayaran digital, dan E-Tiket QR untuk fasilitas olahraga milik Pemerintah Kota Palembang & Provinsi Sumatera Selatan.",
  image: "/images/projects/fitarena/00-cover-fitarena.png",
  link_demo:
    "https://www.figma.com/proto/6Cp0Dv8u2ba6F8Ev9JQ4mq/Untitled?node-id=0-1&t=QsbfiakWouPbSJzQ-1",
  link_figma:
    "https://www.figma.com/design/6Cp0Dv8u2ba6F8Ev9JQ4mq/Fitarena?node-id=0-1&t=3v8IEcQyjXgbpS46-1",
  link_github: null,
  stacks: ["Figma"],
  highlights: [
    "Design Thinking Process (Empathize to Usability Test)",
    "Real-Time Live Availability & Anti-Double Booking Flow",
    "Complete End-to-End Flow: Search, QR E-Ticket & Reviews",
  ],
  highlights_id: [
    "Metodologi Design Thinking (Empathize hingga Usability Test)",
    "Alur Live Availability Real-Time & Anti-Double Booking",
    "User Flow Lengkap: Cari Venue, E-Tiket QR hingga Ulasan",
  ],
  gallery: [
    {
      src: "/images/projects/fitarena/01-login.png",
      title: "Login & Registration Flow",
      title_id: "Halaman Login & Registrasi",
      caption:
        "Clean onboarding screen with dark-navy branding, password visibility toggle, and social sign-in shortcuts (Google & Facebook).",
      caption_id:
        "Layar masuk modern dengan identitas warna biru navy & kuning emas, pengatur visibilitas sandi, serta opsi login Google & Facebook.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/02-home-dashboard.png",
      title: "Home Dashboard & Official Announcements",
      title_id: "Beranda & Pengumuman Resmi Pemkot",
      caption:
        "Personalized greeting, official facility maintenance notices, Palembang Maju banner, sport category shortcuts, and top-rated venue recommendations.",
      caption_id:
        "Sapaan personal, pengumuman resmi pemeliharaan stadion, banner Palembang Maju, ikon kategori olahraga, serta rekomendasi venue terpopuler.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/03-booking-search.png",
      title: "Facility Discovery & Live Availability",
      title_id: "Pencarian Fasilitas & Live Availability",
      caption:
        "Search bar, sport category filter pills, 'Milik Pemkot Palembang' official badges, transparent hourly pricing, and real-time slot indicators.",
      caption_id:
        "Pencarian lapangan di Palembang, filter cabang olahraga, badge resmi 'Milik Pemkot Palembang', tarif sewa transparan, dan indikator slot real-time.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/04-venue-detail.png",
      title: "Sports Venue Detail",
      title_id: "Detail Fasilitas Olahraga",
      caption:
        "Comprehensive venue showcase for GOR Dempo Futsal Arena featuring official verification badge, location, pricing, description, and direct chat button.",
      caption_id:
        "Informasi lengkap GOR Dempo Futsal Arena lengkap dengan badge Official, alamat, harga per 2 jam, deskripsi fasilitas, dan tombol chat pengelola.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/05-schedule-picker.png",
      title: "Date & Real-Time Session Picker",
      title_id: "Pilih Tanggal & Sesi Real-Time",
      caption:
        "Interactive date strip and 2-hour time slot grid clearly distinguishing booked slots (locked) from available sessions to prevent double booking.",
      caption_id:
        "Pemilih tanggal interaktif dan grid sesi 2 jam yang membedakan slot sudah dipesan (terkunci) dan slot tersedia guna mencegah benturan jadwal.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/06-checkout-payment.png",
      title: "Checkout Summary & Digital Payment",
      title_id: "Ringkasan Checkout & Pembayaran Digital",
      caption:
        "Transparent itemized breakdown with automatic voucher deduction, zero hidden fees, and integrated E-Wallet & QRIS payment options (DANA, OVO, QRIS).",
      caption_id:
        "Rincian biaya transparan dengan potongan voucher otomatis, biaya admin Rp 0, serta pilihan pembayaran digital DANA, OVO, dan QRIS.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/07-eticket-qr.png",
      title: "Digital E-Ticket with QR Code",
      title_id: "E-Tiket Digital Berbasis QR Code",
      caption:
        "Instant digital entry pass displaying Order ID (#ORD-9928A), venue name, booking date/time, and scannable QR code for venue staff verification.",
      caption_id:
        "Tiket masuk digital instan berisi Order ID (#ORD-9928A), nama venue, tanggal & jam main, serta kode QR untuk verifikasi petugas di lokasi.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/08-order-history.png",
      title: "Order History (Active, Completed, Cancelled)",
      title_id: "Riwayat Pesanan Terintegrasi",
      caption:
        "Tabbed reservation tracker letting citizens view active QR tickets, review completed sessions, or inspect cancellation reasons and reschedule quickly.",
      caption_id:
        "Pelacak reservasi bertab (Aktif, Selesai, Dibatalkan) untuk membuka tiket QR, memberi ulasan sesi selesai, atau menjadwalkan ulang.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/09-vouchers.png",
      title: "My Vouchers & Public Promos",
      title_id: "Voucher Saya & Promo Layanan",
      caption:
        "Organized voucher wallet displaying active discounts (20% off, Rp50k off, Free 1 Hour) with expiry reminders and one-tap redemption.",
      caption_id:
        "Dompet voucher terstruktur berisi promo diskon (20%, potongan Rp50rb, gratis 1 jam) lengkap dengan masa berlaku dan tombol gunakan cepat.",
      device: "mobile",
    },
    {
      src: "/images/projects/fitarena/10-review-rating.png",
      title: "Post-Session Review & Star Rating",
      title_id: "Beri Ulasan & Rating Fasilitas",
      caption:
        "5-star rating and written feedback form after completed bookings to continuously elevate public sports facility transparency and service quality.",
      caption_id:
        "Formulir penilaian 5 bintang dan ulasan tertulis setelah selesai berolahraga guna menjaga transparansi serta meningkatkan mutu fasilitas publik.",
      device: "mobile",
    },
  ],
  content: `## Overview

Palembang and South Sumatra offer numerous public sports facilities—including **GOR Dempo Futsal Arena**, **Stadion Kamboja**, **Lapangan Bulu Tangkis Cempako**, **Lapangan Tenis Pemkot**, **Istana Bowling Arena**, **GOR Ranau**, **JSC Tennis Court**, and **Lapangan Hatta**. However, manual booking processes often lead to opaque schedules, slow offline administration, and double-booking conflicts.

**FitArena** is a mobile UI/UX design case study created by **A2V Team** (Muhammad Arifin, Viona Violetta, and Nur Asti Pavita — Information Systems, UIN Raden Fatah Palembang) to transform public sports facility reservations into a fast, transparent, and integrated digital public service portal.

## Design Methodology (Design Thinking)

- **Empathize:** Observed manual sports venue booking bottlenecks and interviewed citizens, sports communities, and public facility managers.
- **Define:** Synthesized core pain points around real-time availability transparency, schedule conflicts, and fragmented administrative records.
- **Ideate:** Mapped end-to-end user flows covering authentication, discovery, live slot selection, voucher redemption, digital payment, QR ticketing, and feedback.
- **Prototype:** Crafted high-fidelity mobile interfaces and a fully clickable interactive prototype in **Figma** with a cohesive Navy Blue & Gold public-service design system.
- **Test:** Conducted usability testing with prospective users and iterated on visual clarity, booking confirmation feedback, and navigation hierarchy.

## Key UI/UX Features

- **Facility Search & Official Verification:** Instant search and category filtering (Futsal, Badminton, Football, Tennis, Bowling) with clear *Milik Pemkot Palembang* badges and transparent pricing.
- **Real-Time Live Availability:** Interactive date and 2-hour session selector that visually locks already-booked slots to eliminate double booking.
- **Seamless Digital Checkout & Vouchers:** Itemized order summary supporting promo vouchers and modern digital payments (DANA, OVO, QRIS) with instant confirmation.
- **QR E-Ticket & Reservation History:** Scannable digital entry pass (\`#ORD-9928A\`) paired with organized Active, Completed, and Cancelled booking tabs.
- **Ratings, Reviews & Direct Support:** 5-star facility reviews and direct manager chat to maintain service accountability and continuous improvement.

## Impact & Value

- **For Citizens & Sports Communities:** Saves time with 24/7 mobile reservations, transparent pricing, and guaranteed real-time slots without visiting venues in person.
- **For Local Government & Venue Managers:** Centralizes reservation data, eliminates manual bookkeeping errors, and supports digital transformation of public sports services in Palembang.`,
  content_id: `## Ringkasan Proyek

Kota Palembang dan Provinsi Sumatera Selatan memiliki banyak fasilitas olahraga publik—seperti **GOR Dempo Futsal Arena**, **Stadion Kamboja**, **Lapangan Bulu Tangkis Cempako**, **Lapangan Tenis Pemkot**, **Istana Bowling Arena**, **GOR Ranau**, **JSC Tennis Court**, dan **Lapangan Hatta**. Namun, pemesanan yang masih manual sering menimbulkan keterbatasan informasi jadwal *real-time*, administrasi lambat, hingga potensi benturan jadwal (*double booking*).

**FitArena** adalah studi kasus perancangan UI/UX aplikasi mobile yang disusun oleh **Tim A2V** (Muhammad Arifin, Viona Violetta, dan Nur Asti Pavita — Sistem Informasi UIN Raden Fatah Palembang) sebagai portal layanan publik digital untuk mewujudkan reservasi fasilitas olahraga pemerintah yang cepat, transparan, dan terintegrasi.

## Metodologi Perancangan (Design Thinking)

- **Empathize (Empati):** Observasi langsung proses reservasi manual serta wawancara masyarakat, komunitas olahraga, dan pengelola fasilitas.
- **Define (Definisi Masalah):** Merumuskan kendala utama terkait keterbukaan jadwal *real-time*, pencegahan *double booking*, serta pencatatan terpusat.
- **Ideate (Ideasi):** Merancang *user flow* menyeluruh mulai dari pencarian venue, *live availability*, penggunaan voucher, pembayaran digital, hingga E-Tiket QR.
- **Prototype (Prototipe):** Mendesain antarmuka *high-fidelity* dan prototipe interaktif penuh di **Figma** dengan sistem visual biru navy & kuning emas yang tegas dan mudah dipahami.
- **Test (Pengujian):** Melakukan *usability testing* kepada calon pengguna untuk menyempurnakan kejelasan informasi, alur pemesanan, dan navigasi.

## Fitur Utama yang Dirancang

- **Pencarian Fasilitas & Verifikasi Resmi:** Filter berdasarkan cabang olahraga (Futsal, Bulu Tangkis, Sepak Bola, Tenis, Bowling), badge resmi *Milik Pemkot Palembang*, serta tarif sewa terbuka.
- **Live Availability Real-Time:** Pemilih tanggal dan sesi 2 jam yang langsung menandai slot sudah dipesan (terkunci) untuk mencegah benturan jadwal.
- **Checkout Transparan & Pembayaran Digital:** Ringkasan biaya lengkap dengan potongan voucher otomatis, biaya admin transparan, dan metode pembayaran DANA, OVO, serta QRIS.
- **E-Tiket QR & Riwayat Pesanan:** Tiket digital berkode QR (\`#ORD-9928A\`) untuk verifikasi petugas di lokasi, disertai tab riwayat *Aktif*, *Selesai*, dan *Dibatalkan*.
- **Review, Rating & Chat Pengelola:** Fitur ulasan bintang 5 pasca-olahraga serta akses chat langsung dengan pengelola fasilitas untuk menjaga transparansi mutu layanan.

## Dampak & Manfaat

- **Bagi Masyarakat & Komunitas:** Menghemat waktu tanpa harus datang ke lokasi, memperoleh kepastian jadwal *real-time*, serta transparansi harga sewa.
- **Bagi Pengelola & Pemerintah Daerah:** Mempermudah monitoring jadwal terpusat, mengurangi pencatatan manual, dan mendukung transformasi digital pelayanan publik di Kota Palembang.`,
  is_show: true,
  is_featured: true,
};
