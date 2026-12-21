import { ProjectItem } from "@/common/types/projects";

export const portfolioArifinProject: ProjectItem = {
  id: 10,
  title: "Personal Portfolio — Interactive Multi-Theme Next.js 16 Showcase",
  title_id: "Website Portofolio Personal — Showcase Interaktif Multi-Tema Next.js 16",
  slug: "personal-portfolio-nextjs",
  category: "Web Platform",
  role: "Full-Stack Developer & UI/UX Designer",
  role_id: "Full-Stack Developer & UI/UX Designer",
  year: "2026",
  description:
    "An interactive personal developer portfolio built with Next.js 16 and React 19 featuring seamless bilingual (ID/EN) routing, 8 dynamic color themes, custom HTML5 Canvas pixel-art banners, theme-aware SVG cursors, and persistent cross-locale background audio.",
  description_id:
    "Website portofolio personal interaktif berbasis Next.js 16 dan React 19 dengan dukungan dwibahasa (ID/EN), 8 tema warna dinamis, banner animasi HTML5 Canvas bertema pop-culture, kursor SVG kustom, dan sistem audio BGM persisten lintas bahasa.",
  image: "/images/projects/portfolio-arifin/01-cover-home.png",
  link_demo: "https://muhammadarifin.web.id",
  link_github: null,
  stacks: ["Next.js", "React.js", "TypeScript", "TailwindCSS", "Framer Motion"],
  highlights: [
    "8 Dynamic Themes + Custom HTML5 Canvas Pixel-Art Banners",
    "Seamless Bilingual ID/EN Routing via next-intl & SSG",
    "Web Audio Click SFX + Persistent Cross-Locale BGM Player",
  ],
  highlights_id: [
    "8 Tema Warna Dinamis + Banner Pixel-Art HTML5 Canvas",
    "Dwibahasa ID/EN Mulus dengan next-intl & Static Generation",
    "Click SFX Web Audio + Pemutar BGM Persisten Lintas Bahasa",
  ],
  gallery: [
    {
      src: "/images/projects/portfolio-arifin/01-cover-home.png",
      title: "Home — Animated Canvas Banner & Curved Sidebar",
      title_id: "Beranda — Banner Animasi Canvas & Sidebar Interaktif",
      caption:
        "Landing view featuring the HTML5 Canvas pixel-art Gotham banner, interactive skills marquee, mascot, 8-theme switcher, BGM toggle, and 1-click language flag.",
      caption_id:
        "Tampilan beranda dengan banner pixel-art HTML5 Canvas, marquee keahlian, maskot interaktif, pemilih 8 tema, tombol BGM, dan pengubah bahasa 1-klik.",
      device: "desktop",
    },
    {
      src: "/images/projects/portfolio-arifin/02-projects-showcase.png",
      title: "Projects — Category Filter & Case Study Grid",
      title_id: "Proyek — Filter Kategori & Grid Studi Kasus",
      caption:
        "Filterable project showcase spanning Web & SaaS, Mobile Apps, UI/UX Design, and E-Commerce with featured tags, gallery counts, and stack badges.",
      caption_id:
        "Etalase proyek dengan filter kategori (Web & SaaS, Aplikasi Mobile, Desain UI/UX, E-Commerce), label unggulan, jumlah galeri, dan ikon teknologi.",
      device: "desktop",
    },
    {
      src: "/images/projects/portfolio-arifin/03-about-experience.png",
      title: "About — Profile & Expandable Career Timeline",
      title_id: "Tentang — Profil & Lini Masa Karier Interaktif",
      caption:
        "Engineering bio paired with expandable work experience cards, real work documentation thumbnails, and fullscreen portal lightbox.",
      caption_id:
        "Narasi profil insinyur perangkat lunak dipadukan dengan kartu pengalaman kerja yang dapat diperluas beserta dokumentasi foto kerja.",
      device: "desktop",
    },
    {
      src: "/images/projects/portfolio-arifin/04-contact-interactive.png",
      title: "Contact — Collaboration CTA & Direct Message Form",
      title_id: "Kontak — Hub Sosial & Formulir Pesan Langsung",
      caption:
        "One-click email copy, centralized social links (GitHub, LinkedIn, Instagram), and validated contact form powered by React Hook Form.",
      caption_id:
        "Salin email 1-klik, kartu tautan sosial terpusat (GitHub, LinkedIn, Instagram), serta formulir pesan langsung tervalidasi dengan React Hook Form.",
      device: "desktop",
    },
  ],
  is_show: true,
  is_featured: false,
  content: `## Overview

As a Full-Stack Developer & UI/UX Designer, I wanted a personal portfolio that goes beyond a static project list—demonstrating frontend engineering craft, clean modular architecture, and memorable interactive personality. Built with **Next.js 16 (App Router)** and **React 19**, this portfolio combines *static-first* performance with full bilingual support (ID/EN), dynamic theming, and subtle audio-visual polish.

## Key Features

- **8 Dynamic Color Themes + HTML5 Canvas Pixel-Art Banners:** Instant theme switching (*Dark, Light, Green, Blue, Brown, Pink, Yellow, Red*) synchronized across CSS tokens, interactive mascot, custom SVG cursor artwork, and 4 paired HTML5 Canvas pixel-art scenes (*Gotham/Mario, Doom/Space, West/Samurai, Breaking/Spider*).
- **Seamless Bilingual (ID & EN) via \`next-intl\`:** Full translation across navigation, bio, career history, project case studies, and SEO metadata with a 1-click circular flag switcher in the sidebar.
- **Interactive Audio Engine (Click SFX + Singleton BGM):** Crisp Web Audio API click feedback paired with a module-level singleton \`HTMLAudioElement\` (\`sessionStorage\`-synced) so background music plays uninterrupted across locale switches and route transitions.
- **Modular Project Showcase with Category Filters & Lightbox:** Presents Web, SaaS, Mobile App, UI/UX Design, and E-Commerce case studies with category filtering, Markdown documentation, and a fullscreen image lightbox.
- **Career Timeline & Work Documentation Gallery:** Expandable experience cards featuring cropped real-world work photos that open in an accessible \`createPortal\` lightbox with \`Esc\` key support.
- **Contact Hub & Direct Message Form:** Centralized social links (GitHub, LinkedIn, Instagram), 1-click email copy, and a validated \`react-hook-form\` contact form connected to \`/api/email\`.

## Architecture & Tech Highlights

- **Strict Modular Codebase:** Clean domain separation (\`app/\`, \`modules/\`, \`services/projects/\`, \`common/components/elements/banner/\`, \`common/components/elements/cursor/\`) keeping every source file concise (< 350 lines) with zero dead code and zero ESLint warnings.
- **React 19 & Next.js 16 Patterns:** Leverages \`useSyncExternalStore\` for hydration-safe theme/audio synchronization, Next.js 16 \`proxy.ts\` locale routing, and Static Site Generation (SSG) for all bilingual project detail pages.
- **Lean Dependencies & Fast Builds:** Uses native browser \`fetch\` and Clipboard APIs alongside Tailwind CSS v4 and Turbopack for rapid compilation and instant page loads.

## Impact & Use Case

Serves as Muhammad Arifin's official digital showcase for recruiters, freelance clients, and engineering collaborators—presenting Web, Mobile, and UI/UX case studies in a structured format while acting as a live demonstration of modern Next.js engineering.`,
  content_id: `## Ringkasan Proyek

Sebagai seorang Full-Stack Developer & UI/UX Designer, saya membutuhkan wadah portofolio yang tidak hanya sekadar menampilkan daftar proyek statis, melainkan juga mencerminkan kualitas rekayasa frontend, kerapian arsitektur kode, serta karakter visual yang kuat. **Personal Portfolio Website** ini dibangun menggunakan **Next.js 16 (App Router)** dan **React 19** dengan pendekatan *static-first* yang ringan, modular, dwibahasa (Indonesia & Inggris), dan interaktif dari sisi visual maupun audio.

## Fitur Utama

- **8 Tema Warna Dinamis + Banner Animasi HTML5 Canvas:** Pengguna dapat mengganti tema secara instan (*Hitam, Putih, Hijau, Biru, Coklat, Pink, Kuning, Merah*) yang menyinkronkan palet warna CSS, maskot interaktif, kursor SVG kustom, hingga 4 pasangan adegan pixel-art di HTML5 Canvas (*Gotham/Mario, Doom/Space, West/Samurai, Breaking/Spider*).
- **Dwibahasa Seamless (ID & EN) via \`next-intl\`:** Seluruh navigasi, profil, riwayat karier, studi kasus proyek, dan metadata SEO diterjemahkan penuh dengan tombol bendera 1-klik di sidebar.
- **Sistem Audio Interaktif (Click SFX + Singleton BGM):** Efek suara klik halus via Web Audio API dipadukan dengan pemutar musik latar lokal (\`HTMLAudioElement\` singleton + \`sessionStorage\`) yang tetap mengalir mulus tanpa jeda saat pengguna berpindah bahasa maupun halaman.
- **Etalase Proyek Modular dengan Filter Kategori & Lightbox:** Menampilkan studi kasus Web, SaaS, Mobile App, UI/UX Design, dan E-Commerce lengkap dengan filter kategori, konten Markdown terstruktur, serta galeri *lightbox* layar penuh.
- **Lini Masa Karier & Galeri Dokumentasi:** Halaman *Tentang* menyajikan perjalanan karier dan pendidikan yang dapat diperluas, lengkap dengan thumbnail dokumentasi kerja nyata yang membuka *portal lightbox* dengan dukungan tombol \`Esc\`.
- **Halaman Kontak & Formulir Pesan Langsung:** Dilengkapi kartu tautan sosial terpusat (GitHub, LinkedIn, Instagram), tombol salin email 1-klik, serta formulir pesan tervalidasi (\`react-hook-form\`) menuju API Route \`/api/email\`.

## Arsitektur & Sorotan Teknis

- **Arsitektur Modular & Ketat:** Seluruh modul dibagi bersih berdasarkan domain (\`app/\`, \`modules/\`, \`services/projects/\`, \`common/components/elements/banner/\`, \`common/components/elements/cursor/\`) dengan ukuran file ringkas (< 350 baris per file), 0 *dead code*, dan 0 warning ESLint.
- **React 19 & Next.js 16 Best Practices:** Menggunakan \`useSyncExternalStore\` untuk sinkronisasi tema dan status audio tanpa *hydration mismatch*, Next.js 16 \`proxy.ts\` untuk routing lokal, serta *Static Site Generation (SSG)* untuk seluruh halaman detail proyek dwibahasa.
- **Optimasi Performa & Dependensi Ramping:** Memanfaatkan \`fetch\` dan Clipboard API bawaan browser tanpa library berlebihan, dipadukan dengan Tailwind CSS v4 dan Turbopack untuk build serta muat halaman yang sangat cepat.

## Dampak & Manfaat

Digunakan sebagai profil digital resmi Muhammad Arifin untuk rekruter, klien freelance, dan kolaborator teknologi—mempermudah peninjauan studi kasus proyek Web, Mobile, dan UI/UX secara terstruktur sekaligus menjadi pembuktian langsung kemampuan rekayasa Next.js modern.`,
};
