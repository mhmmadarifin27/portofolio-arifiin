import { ProjectItem } from "@/common/types/projects";

export const halalLifestyleProject: ProjectItem = {
  id: 12,
  title: "PT Halal Lifestyle Indonesia — Halal Certification Advisory Platform",
  title_id: "PT Halal Lifestyle Indonesia — Platform Konsultasi Sertifikasi Halal",
  slug: "halal-lifestyle-indonesia",
  category: "Web Platform",
  role: "Full-Stack Developer & UI/UX Designer",
  role_id: "Full-Stack Developer & UI/UX Designer",
  year: "2026",
  description:
    "A corporate website and BPJPH Halal Certification advisory platform for PT Halal Lifestyle Indonesia, supporting MSMEs, restaurants, national enterprises, and global importers toward Indonesia's 2028 Mandatory Halal regulation. Features an interactive 12-category regulatory index, bilingual ID/EN support, dual brand theming, and direct WhatsApp consultation lead capture.",
  description_id:
    "Website korporat dan platform layanan konsultasi Sertifikasi Halal BPJPH untuk PT Halal Lifestyle Indonesia yang mendampingi UMKM, restoran, korporasi nasional, hingga importir menuju Wajib Halal Tahun 2028. Dilengkapi katalog 12 kategori regulasi interaktif, sistem bilingual (ID/EN), dual-theme, serta formulir konsultasi langsung ke WhatsApp.",
  image: "/images/projects/halal-lifestyle-indonesia/01-cover-hero.png",
  link_demo: "https://www.halallifestyleind.id",
  link_github: null,
  stacks: ["Next.js", "React.js", "TypeScript", "TailwindCSS", "Framer Motion"],
  highlights: [
    "Interactive 12-Category 2028 Mandatory Halal Regulatory Index",
    "Bilingual ID/EN, Dual Brand Theme & Direct WhatsApp Consultation API",
    "PageSpeed 95–99+ Optimization, WCAG AA & Structured JSON-LD SEO",
  ],
  highlights_id: [
    "Indeks Interaktif 12 Kategori Wajib Halal 2028 (Produk, Jasa, Impor)",
    "Bilingual ID/EN, Dual Brand Theme & API Konsultasi Langsung WhatsApp",
    "Optimasi PageSpeed 95–99+, Aksesibilitas WCAG AA & SEO JSON-LD",
  ],
  gallery: [
    {
      src: "/images/projects/halal-lifestyle-indonesia/01-cover-hero.png",
      title: "Hero Landing & 2028 Mandatory Halal Ribbon",
      title_id: "Halaman Utama & Pita Regulasi Wajib Halal 2028",
      caption:
        "Full-bleed corporate hero with transparent navbar, bilingual switcher, dual brand theme, and direct consultation call-to-action.",
      caption_id:
        "Hero korporat layar penuh dengan navbar transparan, pengubah bahasa ID/EN, tema ganda, dan tombol konsultasi cepat.",
      device: "desktop",
    },
    {
      src: "/images/projects/halal-lifestyle-indonesia/03-regulasi-halal.png",
      title: "Interactive 12-Category Halal Regulatory Index",
      title_id: "Indeks Interaktif 12 Kategori Wajib Halal (/regulasi)",
      caption:
        "Filterable regulatory catalog across Products, Services, and Imports with custom editorial SVG illustrations per category.",
      caption_id:
        "Katalog 12 kategori produk dan jasa wajib bersertifikat halal lengkap dengan filter sektor dan ilustrasi SVG kustom.",
      device: "desktop",
    },
    {
      src: "/images/projects/halal-lifestyle-indonesia/02-layanan-sertifikasi.png",
      title: "Halal Certification Services Hub",
      title_id: "Hub Layanan Sertifikasi Halal Nasional & Global (/layanan)",
      caption:
        "Structured multi-page hub covering SIHALAL BPJPH assistance, SJPH & audit consulting, national enterprises, and global importers.",
      caption_id:
        "Halaman hub layanan terstruktur mencakup pendampingan SIHALAL BPJPH, konsultasi SJPH & audit, usaha nasional, serta importir global.",
      device: "desktop",
    },
    {
      src: "/images/projects/halal-lifestyle-indonesia/04-usaha-nasional.png",
      title: "National Enterprise Service & BPJPH Workflow",
      title_id: "Detail Layanan Pelaku Usaha Nasional & Tahapan BPJPH",
      caption:
        "Dedicated advisory breakdown outlining certification milestones, field documentation, and bandwidth-saving video facade.",
      caption_id:
        "Penjelasan detail tahapan pendampingan sertifikasi BPJPH lengkap dengan dokumentasi lapangan dan video facade hemat kuota.",
      device: "desktop",
    },
    {
      src: "/images/projects/halal-lifestyle-indonesia/05-profil-ceo.png",
      title: "CEO Editorial Profile & BNSP Halal Supervisor",
      title_id: "Profil Editorial CEO & Konsultan Penyelia Halal BNSP",
      caption:
        "Executive profile page showcasing leadership credentials, consultant team structure, and institutional trust proof.",
      caption_id:
        "Halaman profil pimpinan dan tim konsultan penyelia halal BNSP untuk memperkuat kredibilitas perusahaan.",
      device: "desktop",
    },
    {
      src: "/images/projects/halal-lifestyle-indonesia/06-tampilan-mobile.png",
      title: "Responsive Mobile Experience & Curved Drawer",
      title_id: "Tampilan Mobile Responsif & Curved Drawer Menu",
      caption:
        "Mobile-first hero with circular ID/EN flag toggle, lazy-loaded elastic curved navigation drawer, and floating WhatsApp CTA.",
      caption_id:
        "Antarmuka mobile-first dengan tombol bendera ID/EN, menu drawer melengkung lazy-loaded, dan tombol WhatsApp melayang.",
      device: "mobile",
    },
  ],
  is_show: true,
  is_featured: true,
  content: `## Overview

Ahead of Indonesia's **2028 Mandatory Halal Regulation** (Law No. 33 of 2014 & BPJPH regulations), MSMEs, restaurants, caterers, distributors, national corporations, and overseas importers need clear regulatory guidance and a credible consultation channel.

The **PT Halal Lifestyle Indonesia** web platform serves as both an official corporate showcase and a high-converting lead-generation engine—translating complex BPJPH halal compliance requirements into intuitive navigation, mobile-first performance, and organic search visibility.

## Key Features

- **Interactive 12-Category Mandatory Halal Index (\`/regulasi\`):** Complete catalog of 12 mandatory halal product and service categories with sector filters (*All*, *Products*, *Services*, *Imports*) and custom editorial SVG illustrations.
- **Multi-Page Service Architecture (\`/layanan/*\`):** Dedicated service hub and 4 detail pages covering *SIHALAL BPJPH Assistance*, *SJPH & Audit Consulting*, *National Enterprises*, and *Global Importers*.
- **Direct WhatsApp Lead Capture & Consultation API (\`/api/konsultasi\`):** Free initial consultation form with business scale & category validation, automatic formatted WhatsApp forwarding, 1-click message copy, input sanitization, and server-side honeypot anti-spam.
- **Bilingual System (ID/EN) & Dual Brand Theme Switcher:** Seamless Indonesian/English switching via circular flag toggle plus instant **Sky-Blue** and **Halal Royal Purple** theming with an anti-FOUC inline script.
- **Mobile-First Curved Drawer & Proof Gallery:** Lazy-loaded elastic SVG curved drawer menu, swipeable 2-card carousel, lightbox field documentation gallery, verified client testimonials, and auto-toggling floating WhatsApp button.
- **Corporate Profile & Trust Proof (\`/profil/*\`):** Company profile, CEO biography, consultant team overview, and client logo marquee spanning enterprises, state-owned companies, institutions, and hospitals.

## Architecture & Tech Highlights

- **Next.js 16 App Router & Technical SEO:** 11 structured routes with per-page metadata, canonical \`metadataBase\`, dynamic \`sitemap.ts\`, \`robots.ts\`, and Schema.org JSON-LD (\`Organization\` & \`ProfessionalService\`).
- **PageSpeed 95–99+ Optimization:** AVIF/WebP image optimization with 31-day cache TTL, Latin-subset \`@fontsource\` fonts (~85–90% CSS reduction), compressed \`<Image>\` video facade, and \`IntersectionObserver\` / \`ResizeObserver\` guards to pause off-screen animations.
- **WCAG AA Accessibility:** Contrast ratios ≥ 4.5:1 across all surfaces, \`inert\` + \`aria-hidden\` on inactive carousel slides, clean heading hierarchy, and valid ARIA roles.

## Impact & Use Case

Empowers MSMEs, F&B owners, corporate quality managers, and global importers to immediately verify whether their products fall under the 12 mandatory halal categories and connect directly with BNSP-certified halal supervisors via structured WhatsApp consultations.`,
  content_id: `## Ringkasan Proyek

Menjelang pemberlakuan **Wajib Halal Tahun 2028** di Indonesia (berdasarkan UU No. 33 Tahun 2014 & regulasi BPJPH), banyak pelaku usaha—mulai dari UMKM, restoran, katering, distributor, korporasi nasional, hingga importir produk luar negeri—membutuhkan informasi regulasi yang mudah dipahami sekaligus jalur konsultasi yang cepat dan kredibel.

Platform web **PT Halal Lifestyle Indonesia** dibangun sebagai etalase digital resmi sekaligus *lead-generation engine* yang menerjemahkan regulasi halal BPJPH menjadi navigasi layanan yang jernih, cepat di perangkat mobile, dan teroptimasi penuh untuk mesin pencari (SEO).

## Fitur Utama

- **Indeks Interaktif 12 Kategori Wajib Halal (\`/regulasi\`):** Menampilkan daftar lengkap 12 kategori produk dan jasa wajib bersertifikat halal dengan filter interaktif (*Semua*, *Produk*, *Jasa*, *Impor*) serta ilustrasi SVG kustom berwarna.
- **Arsitektur Layanan Multi-Halaman (\`/layanan/*\`):** Halaman hub layanan dan 4 halaman detail untuk *Pendampingan SIHALAL BPJPH*, *Konsultasi SJPH & Audit*, *Pelaku Usaha Nasional*, serta *Importir & Produk Global*.
- **Formulir Konsultasi & API WhatsApp Langsung (\`/api/konsultasi\`):** Validasi skala usaha dan kategori produk, penyusunan ringkasan pesan otomatis ke WhatsApp konsultan, tombol salin pesan, sanitasi input, serta proteksi anti-spam *honeypot* di sisi server.
- **Sistem Bilingual (ID/EN) & Dual Brand Theme:** Pengubah bahasa Indonesia/Inggris dengan tombol bendera melingkar serta tema ganda **Sky-Blue** dan **Halal Royal Purple** dengan *anti-FOUC inline script*.
- **Interaksi Mobile-First & Galeri Bukti Lapangan:** Menu navigasi *elastic SVG curved drawer* yang di-*lazy load*, carousel sentuh otomatis, galeri dokumentasi lapangan ber-lightbox, testimoni klien terverifikasi, dan tombol WhatsApp melayang.
- **Profil Korporat & Bukti Kepercayaan (\`/profil/*\`):** Halaman profil perusahaan, biografi CEO, struktur tim konsultan, serta marquee logo klien dari berbagai korporasi, BUMN, institusi, dan rumah sakit.

## Arsitektur & Sorotan Teknis

- **Next.js 16 App Router & Technical SEO:** 11 rute halaman terstruktur dengan metadata SEO per halaman, canonical \`metadataBase\`, \`sitemap.ts\`, \`robots.ts\`, dan Schema.org JSON-LD (\`Organization\` & \`ProfessionalService\`).
- **Optimasi Performa PageSpeed 95–99+:** Konfigurasi gambar AVIF/WebP dengan cache 31 hari, subsetting font \`@fontsource\` khusus Latin (memangkas ~85–90% ukuran CSS font), *video facade* berbasis \`<Image>\`, serta \`IntersectionObserver\` untuk menghentikan animasi di luar viewport.
- **Aksesibilitas WCAG AA:** Kontras warna ≥ 4.5:1 di seluruh permukaan, atribut \`inert\` + \`aria-hidden\` pada slide non-aktif, hirarki heading berurutan, dan peran ARIA yang valid.

## Dampak & Manfaat

Mempermudah UMKM, pemilik restoran/katering, manajer mutu korporasi, dan importir mengecek kewajiban sertifikasi halal produk/jasanya sekaligus mempercepat konsultasi terstruktur bersama penyelia halal bersertifikat BNSP.`,
};
