import { ProjectItem } from "@/common/types/projects";

export const rafaPegawaiProject: ProjectItem = {
  id: 6,
  title: "RafaPegawai — Campus HR & Lecturer Portal UI/UX",
  title_id: "RafaPegawai — Desain UI/UX Aplikasi Kepegawaian Kampus",
  slug: "rafapegawai-uiux-campus-hr",
  category: "UI/UX Design",
  role: "UI/UX Designer (Group 4-J)",
  role_id: "UI/UX Designer (Kelompok 4-J)",
  year: "2026",
  description:
    "Mobile UI/UX design for RafaPegawai—an integrated campus human-resource and academic staff portal for UIN Raden Fatah Palembang supporting multi-role workflows (Admin, Lecturer, Staff), attendance tracking, leave verification, teaching & research logs, payroll slips, and student thesis supervision.",
  description_id:
    "Desain UI/UX aplikasi mobile RafaPegawai—portal kepegawaian dan aktivitas akademik terpadu untuk UIN Raden Fatah Palembang yang mendukung alur kerja multi-peran (Admin, Dosen, Pegawai), presensi, verifikasi cuti, kegiatan Tri Dharma, slip gaji, serta bimbingan mahasiswa.",
  image: "/images/projects/rafapegawai/00-cover-rafapegawai.png",
  link_demo: null,
  link_figma:
    "https://www.figma.com/design/9Pdm58n8smPlfRmkonXcLs/RafaPegawai-kel-4-J?node-id=0-1&p=f&t=sYQZJB1FQoNPrOAP-0",
  link_github: null,
  stacks: ["Figma"],
  highlights: [
    "Multi-Role Architecture (Admin, Lecturer & Staff)",
    "Attendance, Leave Approval & Payroll Slip Flows",
    "Academic Tri Dharma & Student Supervision Tracking",
  ],
  highlights_id: [
    "Arsitektur Multi-Role (Admin, Dosen & Pegawai)",
    "Alur Presensi, Verifikasi Cuti & Slip Gaji Terpadu",
    "Pencatatan Kegiatan Tri Dharma & Bimbingan Mahasiswa",
  ],
  gallery: [
    {
      src: "/images/projects/rafapegawai/01-login-role.png",
      title: "Multi-Role Login Gateway",
      title_id: "Halaman Login Multi-Peran",
      caption:
        "Role-selection login screen allowing Admin, Lecturer (Dosen), and Staff (Pegawai) to enter their dedicated workspace.",
      caption_id:
        "Layar pemilihan peran untuk masuk ke ruang kerja masing-masing: Admin, Dosen, maupun Pegawai.",
      device: "mobile",
    },
    {
      src: "/images/projects/rafapegawai/02-dashboard-dosen.png",
      title: "Lecturer Dashboard (Dashboard Dosen)",
      title_id: "Dashboard Dosen",
      caption:
        "Centralized lecturer hub featuring attendance, leave schedules, Tri Dharma activities, payroll slips, and student supervision.",
      caption_id:
        "Pusat kendali dosen mencakup menu Presensi, Jadwal Cuti, Kegiatan Dosen, Slip Gaji, dan Bimbingan Mahasiswa.",
      device: "mobile",
    },
    {
      src: "/images/projects/rafapegawai/03-dashboard-pegawai.png",
      title: "Staff Dashboard (Dashboard Pegawai)",
      title_id: "Dashboard Pegawai",
      caption:
        "Dedicated employee interface tailored for daily attendance, leave requests, work activity logs, and payroll access.",
      caption_id:
        "Antarmuka khusus pegawai untuk presensi harian, pengajuan cuti, pencatatan kegiatan kerja, dan akses slip gaji.",
      device: "mobile",
    },
    {
      src: "/images/projects/rafapegawai/04-dashboard-admin.png",
      title: "Admin Supervision Dashboard",
      title_id: "Dashboard Admin & Rekap Data",
      caption:
        "Administrative control panel for managing staff accounts, verifying leave & activity submissions, and broadcasting notifications.",
      caption_id:
        "Panel kontrol admin untuk mengelola akun pegawai, memverifikasi pengajuan cuti/kegiatan, serta mengirim notifikasi.",
      device: "mobile",
    },
    {
      src: "/images/projects/rafapegawai/05-presensi-dosen.png",
      title: "Lecturer Attendance Screen",
      title_id: "Layar Presensi Dosen",
      caption:
        "Clean check-in/check-out attendance interface paired with quick access to historical attendance records.",
      caption_id:
        "Antarmuka presensi masuk/keluar yang ringkas dilengkapi akses cepat ke riwayat kehadiran.",
      device: "mobile",
    },
  ],
  content: `## Overview

**RafaPegawai** is a mobile UI/UX design system created for **UIN Raden Fatah Palembang** to unify employee and lecturer administration into one intuitive mobile experience. Instead of handling attendance, leave approvals, teaching/research logs, and payroll slips across separate manual channels, RafaPegawai organizes every workflow cleanly by user role.

## Key UI/UX Features

- **Role-Based Access Flows (Admin, Dosen, Pegawai):** Dedicated login paths and tailored home dashboards for each campus role.
- **Attendance & Leave Management:** Streamlined daily check-in/check-out, attendance history, leave requests, and Admin/Lecturer approval workflows.
- **Academic & Operational Logs:** Structured modules for teaching schedules, research (*Penelitian*), community service (*Pengabdian*), and student thesis supervision (*Bimbingan Mahasiswa*).
- **Admin Recap & Notifications:** Centralized account management, data recapitulation across roles, and custom notification broadcast modals.

## Design System

Designed end-to-end in **Figma** (\`412 × 917\` mobile frames) with consistent institutional UIN Raden Fatah branding, clear card hierarchy, and accessible bottom navigation.`,
  content_id: `## Ringkasan Proyek

**RafaPegawai** adalah desain UI/UX aplikasi mobile yang dirancang untuk **UIN Raden Fatah Palembang** guna menyatukan layanan administrasi pegawai dan dosen dalam satu aplikasi terpadu. Alih-alih mengelola presensi, pengajuan cuti, catatan kegiatan Tri Dharma, dan slip gaji secara terpisah, RafaPegawai menata setiap alur kerja secara rapi berdasarkan peran pengguna.

## Fitur Utama yang Dirancang

- **Alur Multi-Peran (Admin, Dosen, Pegawai):** Halaman login pemilihan peran dan dashboard khusus yang disesuaikan dengan kebutuhan tiap pengguna.
- **Presensi & Manajemen Cuti:** Alur presensi harian, riwayat kehadiran, pengajuan cuti, serta halaman verifikasi & persetujuan cuti oleh Admin/Dosen.
- **Aktivitas Akademik & Operasional:** Modul jadwal mengajar, penelitian, pengabdian masyarakat, slip gaji, hingga bimbingan mahasiswa.
- **Rekap Data & Notifikasi Admin:** Pengelolaan akun pegawai, rekap data lintas peran, dan modal pengiriman notifikasi resmi.

## Sistem Desain

Dirancang menyeluruh di **Figma** (frame mobile \`412 × 917\`) dengan identitas visual UIN Raden Fatah Palembang, hierarki kartu yang jelas, dan navigasi bawah yang mudah dijangkau.`,
  is_show: true,
  is_featured: false,
};
