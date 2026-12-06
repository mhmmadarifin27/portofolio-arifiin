import { ProjectItem } from "@/common/types/projects";

export const MOCK_PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: "satriabahari.my.id",
    slug: "satriabahari-my-id",
    description:
      "Personal website & portfolio built from scratch using Next.js, TypeScript, Tailwind CSS, Framer Motion, and multi-language support (EN/ID).",
    image: "/images/placeholder.webp",
    link_demo: "https://www.satriabahari.my.id",
    link_github: "https://github.com/satriabahari/satriabahari.my.id",
    stacks: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion", "Supabase"],
    is_show: true,
    is_featured: true,
  },
  {
    id: 2,
    title: "satriabahari.site",
    slug: "satriabahari-site",
    description:
      "Minimalist developer personal website and link hub showcasing projects, articles, and contact profiles with clean responsive design.",
    image: "/images/placeholder.webp",
    link_demo: "https://satriabahari.site",
    link_github: "https://github.com/satriabahari",
    stacks: ["Next.js", "TypeScript", "TailwindCSS", "React.js"],
    is_show: true,
    is_featured: true,
  },
  {
    id: 3,
    title: "Parto.id Internal Attendance API",
    slug: "parto-attendance-api",
    description:
      "High-performance backend service built with Golang and Clean Architecture for internal attendance tracking, leave requests, and employee profiles.",
    image: "/images/placeholder.webp",
    link_demo: "https://parto.id",
    link_github: "https://github.com/satriabahari",
    stacks: ["Go", "PostgreSql", "Docker"],
    content:
      "## Overview\n\nBuilt scalable RESTful APIs using **Golang** and **PostgreSQL** to handle daily employee clock-in/clock-out workflows, leave requests, and profile management.\n\n## Key Features\n\n- Clean Architecture & modular service layers\n- JWT authentication and role-based access control\n- Optimized SQL queries for attendance logs and leave history\n- Containerized deployment with Docker",
    is_show: true,
    is_featured: false,
  },
  {
    id: 4,
    title: "HIMASI UNJA RFID Attendance",
    slug: "himasi-rfid-attendance",
    description:
      "IoT-integrated RFID attendance platform for HIMASI Universitas Jambi with real-time web dashboard and automated reporting.",
    image: "/images/placeholder.webp",
    link_demo: "https://himasi.unja.ac.id",
    link_github: "https://github.com/satriabahari",
    stacks: ["Next.js", "TypeScript", "TailwindCSS", "Prisma", "PostgreSql"],
    content:
      "## Overview\n\nDigitalized organizational attendance workflows by connecting RFID hardware scanners with a real-time **Next.js** and **Prisma** web dashboard.\n\n## Impact\n\n- Eliminated paper attendance logs\n- Real-time member tracking and exportable reports\n- Led a 5-person engineering team to production launch",
    is_show: true,
    is_featured: false,
  },
  {
    id: 5,
    title: "Berbagi.link Mobile App",
    slug: "berbagi-link-mobile",
    description:
      "Native Android mobile application built with Kotlin, Jetpack Compose, Room Database, and Hilt for managing digital bio links on the go.",
    image: "/images/placeholder.webp",
    link_demo: "https://berbagi.link",
    link_github: "https://github.com/satriabahari",
    stacks: ["Kotlin", "Jetpack Compose", "Firebase"],
    content:
      "## Overview\n\nDeveloped as part of the Bangkit Academy Company Track Capstone Project in collaboration with PT Amanah Karya Indonesia.\n\n## Tech Highlights\n\n- MVVM Architecture with Hilt dependency injection\n- Offline-first caching using Room Database\n- Selected as Best Team in the Company Track Capstone Project",
    is_show: true,
    is_featured: false,
  },
  {
    id: 6,
    title: "Smart Inventory Dashboard",
    slug: "smart-inventory-dashboard",
    description:
      "Full-stack inventory management web application with real-time stock alerts, analytics charts, and role-based access control.",
    image: "/images/placeholder.webp",
    link_demo: "https://www.satriabahari.my.id",
    link_github: "https://github.com/satriabahari",
    stacks: ["React.js", "TypeScript", "TailwindCSS", "Node.js", "Express.js", "MySql"],
    content:
      "## Overview\n\nA modern web-based inventory management system for tracking products, suppliers, stock movements, and sales analytics.",
    is_show: true,
    is_featured: false,
  },
];

export const getProjectsData = async (): Promise<ProjectItem[]> => {
  return MOCK_PROJECTS;
};

export const getProjectsDataBySlug = async (
  slug: string,
): Promise<ProjectItem> => {
  const found = MOCK_PROJECTS.find((item) => item.slug === slug);
  return found || MOCK_PROJECTS[0];
};
