import { ProjectItem } from "@/common/types/projects";

export const tylerDurdenProject: ProjectItem = {
  id: 4,
  title: "TYLER DURDEN — Streetwear Catalog & Brand Journal",
  title_id: "TYLER DURDEN — Katalog Streetwear & Jurnal Brand",
  slug: "tyler-durden-streetwear-astro",
  category: "E-Commerce",
  role: "Front-End Developer & UI Designer",
  role_id: "Front-End Developer & UI Designer",
  year: "2026",
  description:
    "A Project Mayhem-inspired streetwear catalog and interactive editorial brand journal featuring 60 curated products, category and tag filtering, a persistent localStorage shopping cart with direct WhatsApp checkout, and an interactive storyboard timeline. Built with Astro, React, and Tailwind CSS v4.",
  description_id:
    "Website katalog streetwear bertema Project Mayhem dengan 60 produk terkurasi, filter kategori & tag interaktif, keranjang belanja persisten berbasis localStorage dengan checkout langsung ke WhatsApp, serta halaman jurnal naratif interaktif. Dibangun dengan Astro, React, dan Tailwind CSS v4 untuk performa statis super cepat.",
  image: "/images/projects/tyler-durden/01-hero-landing.jpg",
  link_demo: "https://tylerdurden.vercel.app/",
  link_github: "https://github.com/mhmmadarifin27/tylerdurden",
  stacks: ["Astro.js", "React.js", "TypeScript", "TailwindCSS", "Vite"],
  highlights: [
    "Astro 5 Static Site + React 19 Islands",
    "60 Curated Products & Quick-View Modal",
    "Zero-Backend Cart + Direct WhatsApp Checkout",
  ],
  highlights_id: [
    "Astro 5 Static Generation + React 19 Islands",
    "60 Produk Terkurasi & Modal Quick-View Interaktif",
    "Keranjang Persisten + Checkout Langsung WhatsApp",
  ],
  gallery: [
    {
      src: "/images/projects/tyler-durden/01-hero-landing.jpg",
      title: "Landing Hero — You Are Not Your Khakis",
      title_id: "Landing Hero — You Are Not Your Khakis",
      caption:
        "Main storefront hero section with transparent navigation, editorial typography, and 'Explore The Mayhem' call-to-action.",
      caption_id:
        "Bagian hero utama storefront dengan navigasi transparan, tipografi editorial gelap, dan tombol CTA 'Explore The Mayhem'.",
      device: "desktop",
    },
    {
      src: "/images/projects/tyler-durden/02-journal-mayhem.jpg",
      title: "Interactive Brand Journal — Project Mayhem",
      title_id: "Jurnal Brand Interaktif — Project Mayhem",
      caption:
        "Editorial storytelling section showcasing the Project Mayhem narrative and gritty monochrome aesthetic.",
      caption_id:
        "Halaman narasi editorial yang menampilkan kisah Project Mayhem dengan estetika monokrom sinematik.",
      device: "desktop",
    },
  ],
  content: `## Overview

**TYLER DURDEN | Project Mayhem** is an independent streetwear storefront and editorial lookbook pairing dark, gritty cinematic storytelling with a lightweight, zero-backend ordering flow.

To maximize First Contentful Paint, bundle efficiency, and stack diversity across my portfolio, the project was re-architected into **Astro 5** with clean modular data and **React 19 interactive islands**—delivering ultra-fast static HTML pages while preserving rich interactivity across the product catalog, quick-view modals, persistent shopping cart, and interactive brand storyboard.

## Key Features

- **Interactive Product Catalog (60 Curated Items):** Showcases 60 streetwear pieces across 6 categories (\`jackets\`, \`tees\`, \`boots\`, \`jerseys\`, \`accessories\`, \`pants\`) and 3 curation tags (\`new\`, \`essential\`, \`limited\`) with horizontal auto-scrolling sliders, navigation controls, and scroll progress indicators.
- **Product Quick-View Modal:** 3-tab product inspector (*Concept*, *Specs*, *Directive*) with size picker (\`S\`, \`M\`, \`L\`, \`XL\`), quantity adjuster, and automatic subtotal preview before dispatching to the bag.
- **Persistent Cart & Direct WhatsApp Checkout:** Slide-over cart drawer persisted in \`localStorage\`, displaying USD totals alongside estimated Indonesian Rupiah (\`IDR\`) conversion, and formatting the entire itemized order + shipping info into a structured \`wa.me\` WhatsApp message.
- **Interactive Brand Journal & Storyboard (\`/journal\`):** Dedicated editorial timeline presenting brand lore and philosophy across Chapters 01–04 with interactive tab navigation and visual lookbook frames.
- **Thematic Modals & Terminal Newsletter:** Includes *The Manifesto* modal, *Space Monkey ID* easter-egg membership card, *Visit The Compound* location modal, terminal-style newsletter signup, and real-time toast notifications.

## Architecture / Tech Highlights

- **Astro 5 Static Output + React Islands:** Compiles pure static HTML (\`/index.html\` and \`/journal/index.html\`) for instant loads while selectively hydrating interactive UI islands via \`@astrojs/react\`.
- **Clean Data & Shared Chunk Separation:** Decouples product (\`src/data/products.ts\`) and story (\`src/data/chapters.ts\`) datasets from modular UI components (\`CartDrawer\`, \`ProductModal\`, \`SiteModals\`, \`ManifestoModal\`), allowing Vite to optimize shared bundles across pages.
- **Tailwind CSS v4 via Vite Plugin:** Powered by \`@tailwindcss/vite\` with custom editorial typography tokens, marquee animations, and gritty dark scrollbars.
- **Zero-Backend Commerce:** Combines Web Storage API persistence and WhatsApp URL deep-linking for zero hosting/database overhead.

## Impact / Use Case

- **Target Users:** Independent fashion labels, streetwear SMEs, merchandise drops, and creative studios seeking strong brand storytelling paired with direct WhatsApp order conversion.
- **Real Impact:** Delivers blazing-fast browsing across desktop and mobile at zero server cost while converting shoppers straight into cleanly formatted WhatsApp orders.`,
  content_id: `## Ringkasan Proyek

**TYLER DURDEN | Project Mayhem** adalah aplikasi web *brand storefront* dan *editorial lookbook* yang memadukan pengalaman belanja streetwear dengan storytelling bergaya sinematik gelap (*dark gritty aesthetic*) serta alur pemesanan ringkas tanpa backend e-commerce yang berat.

Untuk memaksimalkan kecepatan akses awal (*First Contentful Paint*) dan efisiensi bundle, proyek ini dibangun dengan **Astro 5** bersama **React 19 Islands** serta pemisahan data dan komponen secara modular. Hasilnya adalah situs statis super cepat yang tetap kaya interaksi pada katalog produk, modal detail, keranjang belanja, dan papan cerita (*storyboard*) sejarah brand.

## Fitur Utama

- **Katalog Produk Interaktif (60 Produk Terkurasi):** Menampilkan 60 item streetwear dalam 6 kategori (\`jackets\`, \`tees\`, \`boots\`, \`jerseys\`, \`accessories\`, \`pants\`) dan 3 label kurasi (\`new\`, \`essential\`, \`limited\`), lengkap dengan slider horizontal, navigasi kiri/kanan, dan indikator progres gulir.
- **Modal Quick-View Produk:** Modal detail produk dengan 3 tab (*Concept*, *Specs*, *Directive*), pemilih ukuran (\`S\`, \`M\`, \`L\`, \`XL\`), pengatur kuantitas, dan kalkulasi subtotal otomatis.
- **Keranjang Belanja Persisten & Checkout WhatsApp Langsung:** Drawer keranjang tersimpan otomatis di \`localStorage\`, menghitung total harga USD sekaligus konversi estimasi Rupiah (\`IDR\`), lalu memformat ringkasan pesanan & data pengiriman langsung ke pesan WhatsApp (\`wa.me\`).
- **Jurnal Brand & Storyboard Interaktif (\`/journal\`):** Halaman editorial khusus berisi narasi sejarah, filosofi, dan misi brand dalam format *Interactive Storyboard* (Bab 01–04) dengan navigasi tab interaktif.
- **Modal Tematik, Newsletter Terminal & Notifikasi Toast:** Dilengkapi modal *The Manifesto*, kartu keanggotaan easter egg *Space Monkey ID*, info lokasi *Visit The Compound*, form newsletter bergaya terminal, dan notifikasi toast real-time.

## Arsitektur & Sorotan Teknis

- **Astro 5 Static Generation + React Islands:** Menghasilkan HTML statis murni (\`/index.html\` & \`/journal/index.html\`) yang sangat cepat dimuat sambil menghidrasi komponen interaktif secara selektif lewat \`@astrojs/react\`.
- **Pemisahan Data & Komponen Modular:** Memisahkan dataset produk (\`src/data/products.ts\`) dan cerita (\`src/data/chapters.ts\`) dari lapisan UI serta mengekstrak komponen bersama sehingga Vite memecah shared chunk secara efisien.
- **Tailwind CSS v4 via Vite Plugin:** Menggunakan \`@tailwindcss/vite\` dengan custom theme tokens tipografi editorial, animasi marquee kustom, dan tema gelap konsisten.
- **Zero-Backend Commerce Flow:** Memanfaatkan \`localStorage\` dan WhatsApp deep-link untuk checkout instan tanpa biaya server pembayaran atau database eksternal.

## Dampak & Manfaat Nyata

- **Target Pengguna:** Brand fashion independen, UMKM streetwear, kolektor merchandise, dan studio kreatif yang mengutamakan storytelling brand kuat dengan konversi langsung ke WhatsApp.
- **Manfaat Nyata:** Pengalaman katalog cepat dan responsif di desktop maupun mobile dengan biaya hosting nol (static site), serta format pesanan WhatsApp yang rapi siap diproses admin.`,
  is_show: true,
  is_featured: false,
};
