import { ProjectItem } from "@/common/types/projects";

export const ponpesProject: ProjectItem = {
  id: 8,
  title: "Ponpes Al-Azhar — Islamic Boarding School Web & PPDB UI/UX",
  title_id: "Ponpes Al-Azhar — Desain UI/UX Website & Sistem PPDB Pesantren",
  slug: "ponpes-al-azhar-uiux-ppdb",
  category: "UI/UX Design",
  role: "UI/UX Designer",
  role_id: "UI/UX Designer",
  year: "2026",
  description:
    "Desktop web UI/UX design and interactive Figma prototype for Pondok Pesantren Al-Azhar—featuring an institutional landing page, 3-step online student admission (PPDB) with document upload, graduation status checker, news & article portal, and an admin management dashboard.",
  description_id:
    "Desain UI/UX website desktop dan prototipe interaktif Figma untuk Pondok Pesantren Al-Azhar—mencakup landing page profil pesantren, pendaftaran santri baru (PPDB) 3 langkah dengan unggah dokumen, cek kelulusan, portal berita & artikel, serta dashboard manajemen admin.",
  image: "/images/projects/ponpes/00-cover-ponpes.png",
  link_demo:
    "https://www.figma.com/proto/WX8iRND76KttOlyGSpejLS/ui-ponpes?node-id=63-2404&starting-point-node-id=51%3A4664",
  link_figma:
    "https://www.figma.com/design/WX8iRND76KttOlyGSpejLS/ui-ponpes?node-id=0-1&p=f&t=0OUDb7GqQOaptomy-0",
  link_github: null,
  stacks: ["Figma"],
  highlights: [
    "3-Step Online PPDB Registration & Document Upload",
    "Institutional Landing Page & News Portal",
    "Admin Dashboard for Applicants & Content Control",
  ],
  highlights_id: [
    "Alur PPDB Online 3 Langkah & Unggah Dokumen",
    "Landing Page Profil Pesantren & Portal Berita",
    "Dashboard Admin Manajemen Pendaftar & Artikel",
  ],
  gallery: [
    {
      src: "/images/projects/ponpes/01-landing-page.jpg",
      title: "Institutional Landing Page",
      title_id: "Landing Page Profil Pesantren",
      caption:
        "Hero banner ('Mencetak Generasi Qur'ani & Beradab'), leadership welcome message, and educational pillars of Al-Azhar.",
      caption_id:
        "Banner utama ('Mencetak Generasi Qur'ani & Beradab'), sambutan pimpinan, serta pilar pendidikan Al-Azhar.",
      device: "desktop",
    },
    {
      src: "/images/projects/ponpes/02-ppdb-pendaftaran.jpg",
      title: "Student Admission Form (PPDB)",
      title_id: "Formulir Pendaftaran Santri Baru (PPDB)",
      caption:
        "Structured 3-step online admission form capturing prospective student identity, school origin, and quick WhatsApp admin help.",
      caption_id:
        "Formulir PPDB online 3 langkah untuk pengisian biodata calon santri, asal sekolah, dan bantuan cepat WhatsApp admin.",
      device: "desktop",
    },
    {
      src: "/images/projects/ponpes/03-detail-berita.png",
      title: "News & Article Detail Page",
      title_id: "Halaman Detail Berita & Artikel",
      caption:
        "Editorial article view featuring related news, popular categories, social sharing, and reader comments.",
      caption_id:
        "Tampilan artikel berita pesantren lengkap dengan berita terkait, kategori populer, tombol bagikan, dan kolom komentar.",
      device: "desktop",
    },
    {
      src: "/images/projects/ponpes/04-login-ponpes.png",
      title: "Portal Sign-In Screen",
      title_id: "Halaman Login Portal Pesantren",
      caption:
        "Minimalist desktop authentication screen connecting administrators and staff to the pesantren management dashboard.",
      caption_id:
        "Halaman masuk desktop yang ringkas untuk mengakses dashboard manajemen PPDB dan konten pesantren.",
      device: "desktop",
    },
  ],
  content: `## Overview

**Ponpes Al-Azhar** is a desktop web UI/UX design system crafted in **Figma** to modernize how Islamic boarding schools (*Pondok Pesantren*) present their institutional profile and manage student admissions (**PPDB**) online.

## Key UI/UX Features

- **Institutional Landing Page:** Presents vision, leadership remarks (*KH. Ahmad Abdullah, Lc.*), educational pillars (*Tahfidz Bersanad, Bahasa Arab Aktif, Kajian Kitab Kuning*), and campus facilities.
- **3-Step Online PPDB Flow:** Guides prospective students and parents smoothly through *Data Diri Santri*, *Data Orang Tua*, and *Upload Dokumen* with clear progress indicators.
- **News & Graduation Portal:** Dedicated pages for campus news, article details, and real-time admission status checking.
- **Admin Management Dashboard:** Centralized workspace for reviewing PPDB applicants, managing news/articles, and configuring portal settings.`,
  content_id: `## Ringkasan Proyek

**Ponpes Al-Azhar** adalah sistem desain UI/UX website desktop yang dirancang di **Figma** untuk memodernisasi profil digital pondok pesantren sekaligus mendigitalisasi proses Penerimaan Peserta Didik Baru (**PPDB**) secara online.

## Fitur Utama yang Dirancang

- **Landing Page Profil Pesantren:** Menampilkan visi-misi, sambutan pimpinan (*KH. Ahmad Abdullah, Lc.*), pilar pendidikan (*Tahfidz Bersanad, Bahasa Arab Aktif, Kajian Kitab Kuning*), dan galeri fasilitas modern.
- **Alur PPDB Online 3 Langkah:** Memandu calon santri dan orang tua secara bertahap mulai dari *Data Diri Santri*, *Data Orang Tua*, hingga *Upload Dokumen* dengan indikator progres yang jelas.
- **Portal Berita & Cek Kelulusan:** Halaman informasi kegiatan pesantren, detail artikel, serta pengecekan status kelulusan santri.
- **Dashboard Manajemen Admin:** Panel terpusat untuk memverifikasi pendaftar PPDB, mengelola berita/artikel, dan mengatur konfigurasi portal.`,
  is_show: true,
  is_featured: false,
};
