import { ProjectItem } from "@/common/types/projects";

export const ponpesCendekiaProject: ProjectItem = {
  id: 11,
  title: "Pondok Pesantren Cendekia BAZNAS — Official Web Profile & Portal",
  title_id: "Pondok Pesantren Cendekia BAZNAS — Company Profile & Portal Resmi",
  slug: "ponpes-cendekia-baznas-profile",
  category: "Web Platform",
  role: "Full-Stack Developer & UI/UX Designer",
  role_id: "Full-Stack Developer & UI/UX Designer",
  year: "2026",
  description:
    "Official institutional web profile and information portal for Pondok Pesantren Cendekia BAZNAS Palembang. Showcases zakat-based Tahfidz Mutqin & Kitab Kuning programs, campus facilities, Warta Pesantren news portal, admission info, interactive Google Maps location, and an admin CMS login.",
  description_id:
    "Website company profile dan portal informasi resmi Pondok Pesantren Cendekia BAZNAS Kota Palembang. Menampilkan program pendidikan berbasis zakat (Tahfidz Mutqin & Kitab Kuning), galeri fasilitas unggulan, portal berita Warta Pesantren, info penerimaan santri, peta lokasi interaktif, serta halaman login Admin CMS.",
  image: "/images/projects/ponpes-cendekia/01-cover-hero.jpg",
  link_demo: "https://ponpes-cendekia.vercel.app",
  link_github: null,
  stacks: ["Next.js", "React.js", "TypeScript", "TailwindCSS"],
  highlights: [
    "Official Zakat-Based Boarding School Portal (Palembang)",
    "Warta Pesantren News CMS, Facilities Gallery & Search",
    "Dark/Light Mode, Interactive Maps & Dedicated Admin Login",
  ],
  highlights_id: [
    "Portal Resmi Pesantren Berbasis Zakat Kota Palembang",
    "Portal Warta Pesantren, Galeri Fasilitas & Pencarian Cepat",
    "Mode Terang/Gelap, Peta Lokasi & Halaman Login Dashboard Admin",
  ],
  gallery: [
    {
      src: "/images/projects/ponpes-cendekia/01-cover-hero.jpg",
      title: "Hero Landing — Building a Zakat-Based Golden Generation",
      title_id: "Halaman Utama — Membangun Generasi Emas Berbasis Zakat",
      caption:
        "Institutional hero section featuring Pondok Pesantren Cendekia BAZNAS branding, quick search bar, dark/light toggle, and student registration CTA.",
      caption_id:
        "Bagian hero utama dengan identitas Pondok Pesantren Cendekia BAZNAS, bilah pencarian, pengubah tema, dan tombol ajakan pendaftaran santri baru.",
      device: "desktop",
    },
    {
      src: "/images/projects/ponpes-cendekia/02-fasilitas-unggulan.jpg",
      title: "Featured Facilities Showcase",
      title_id: "Galeri Fasilitas Unggulan Pesantren",
      caption:
        "Structured photo grid highlighting the boarding school's library, outdoor learning pavilion, classrooms, and student dormitory environment.",
      caption_id:
        "Grid foto terstruktur yang menampilkan perpustakaan, pendopo belajar santri, ruang kelas, dan lingkungan asrama pesantren.",
      device: "desktop",
    },
    {
      src: "/images/projects/ponpes-cendekia/03-warta-pesantren.jpg",
      title: "Warta Pesantren — Institutional News Portal",
      title_id: "Warta Pesantren — Portal Berita & Kegiatan",
      caption:
        "Editorial news layout featuring a headline story and chronological activity updates covering KKN programs, student admissions, and library inauguration.",
      caption_id:
        "Tata letak portal berita dengan sorotan berita utama dan daftar kabar kegiatan pesantren, pembukaan PPDB, serta peresmian fasilitas.",
      device: "desktop",
    },
    {
      src: "/images/projects/ponpes-cendekia/04-lokasi-footer.jpg",
      title: "Location Map & Illustrated Institutional Footer",
      title_id: "Peta Lokasi Interaktif & Footer Ilustrasi Pesantren",
      caption:
        "Embedded Google Maps satellite location for Pondok Pesantren Cendekia BAZNAS Palembang paired with a custom-illustrated footer and direct contact channels.",
      caption_id:
        "Integrasi peta satelit Google Maps untuk lokasi pesantren di Palembang beserta footer berilustrasi khusus dan informasi kontak resmi.",
      device: "desktop",
    },
    {
      src: "/images/projects/ponpes-cendekia/05-admin-login.jpg",
      title: "Admin Dashboard Authentication Portal",
      title_id: "Portal Login Dashboard Admin",
      caption:
        "Clean split-screen authentication page for internal IT and admin staff to manage news articles, admissions, and institutional content.",
      caption_id:
        "Halaman autentikasi split-screen yang bersih bagi tim admin untuk mengelola berita Warta Pesantren, data penerimaan, dan konten profil.",
      device: "desktop",
    },
  ],
  is_show: true,
  is_featured: true,
  content: `## Overview

**Pondok Pesantren Cendekia BAZNAS Palembang** needed a credible official digital presence to introduce its zakat-funded Islamic boarding school programs, document student activities, and centralize admission and campus location details for prospective parents.

## Key Features

- **Institutional Hero & Program Overview:** Highlights the vision of *Building a Zakat-Based Golden Generation* alongside the Tahfidz Mutqin and Kitab Kuning curriculum with structured navigation for Profile, Admissions, News, and FAQ.
- **Featured Facilities Gallery:** Transparent showcase of campus infrastructure including the library, outdoor study pavilion, classrooms, and student dormitory.
- ***Warta Pesantren* News Portal:** Editorial news hub featuring a headline article and recent institutional updates on student programs, admissions, and facility launches.
- **Global Search, Theme Toggle & Quick Chat:** Built-in header search, dark/light theme switcher, and floating direct contact button.
- **Interactive Location Map & Admin Login Portal:** Embedded Google Maps satellite view with direct navigation support plus a clean split-screen authentication portal for internal administrators.

## Impact & Use Case

Serves as the official digital face of Pondok Pesantren Cendekia BAZNAS Palembang, enabling prospective students, parents, and zakat donors to explore institutional profiles, campus news, and registration channels in one modern web platform.`,
  content_id: `## Ringkasan Proyek

**Pondok Pesantren Cendekia BAZNAS Kota Palembang** membutuhkan kehadiran digital resmi yang kredibel untuk memperkenalkan program pendidikan berbasis zakat, mendokumentasikan kegiatan santri, serta memudahkan calon wali santri mendapatkan informasi penerimaan dan lokasi pesantren secara terpusat.

## Fitur Utama

- **Beranda & Identitas Kelembagaan:** Menampilkan visi *Membangun Generasi Emas Berbasis Zakat*, kurikulum Tahfidz Mutqin dan Kitab Kuning, serta navigasi cepat menuju Profil, Penerimaan, Berita, dan FAQ.
- **Galeri Fasilitas Unggulan:** Etalase sarana dan prasarana pesantren (perpustakaan, ruang belajar, pendopo kegiatan, dan asrama) yang memberi gambaran transparan bagi calon wali santri.
- **Portal Berita *Warta Pesantren*:** Halaman publikasi artikel dan agenda kegiatan pesantren dengan format berita utama dan daftar berita terkini.
- **Pencarian Global, Mode Tema & Floating Chat:** Bilah pencarian di header, dukungan toggle tema, serta tombol pintasan komunikasi langsung di sudut layar.
- **Integrasi Peta Lokasi & Portal Login Admin:** Embed Google Maps satelit dengan tombol *Petunjuk Arah* serta halaman login khusus pengelola (*Dashboard Admin*).

## Dampak & Manfaat

Menjadi wajah digital resmi Pondok Pesantren Cendekia BAZNAS Kota Palembang yang mempermudah masyarakat, donatur zakat, dan calon wali santri mengakses profil lembaga, kabar kegiatan terbaru, serta informasi pendaftaran dalam satu platform web yang modern dan responsif.`,
};
