import { AchievementItem } from "@/common/types/achievements";

interface GetAchievementsDataProps {
  category?: string;
  search?: string;
  type?: string;
}

export const MOCK_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 1,
    credential_id: "BGKT-2024-MD-001",
    slug: "bangkit-academy-mobile-development",
    name: "Bangkit Academy Mobile Development Graduate",
    issuing_organization: "Google, GoTo & Traveloka",
    type: "certificate",
    category: "mobile",
    url_credential: "https://grow.google/intl/id_id/bangkit/",
    issue_date: "2024-12-20",
    image: "/images/careers/bangkit.png",
    is_show: true,
  },
  {
    id: 2,
    credential_id: "FLUTTER-DEV-2025",
    slug: "cross-platform-mobile-flutter",
    name: "Cross-Platform Mobile App Development with Flutter",
    issuing_organization: "Dicoding Indonesia",
    type: "certificate",
    category: "mobile",
    url_credential: "https://www.dicoding.com/",
    issue_date: "2025-02-10",
    image: "/images/placeholder.webp",
    is_show: true,
  },
  {
    id: 3,
    credential_id: "NEXTJS-LARAVEL-2025",
    slug: "full-stack-web-nextjs-laravel",
    name: "Full-Stack Web Engineering with Next.js & Laravel",
    issuing_organization: "BuildWithAngga",
    type: "certificate",
    category: "web",
    url_credential: "https://buildwithangga.com/",
    issue_date: "2025-04-15",
    image: "/images/placeholder.webp",
    is_show: true,
  },
  {
    id: 4,
    credential_id: "UIUX-FIGMA-2025",
    slug: "ui-ux-product-design-figma",
    name: "UI/UX Design & Interactive Prototyping in Figma",
    issuing_organization: "Google / Coursera",
    type: "certificate",
    category: "uiux",
    url_credential: "https://www.coursera.org/",
    issue_date: "2025-06-18",
    image: "/images/placeholder.webp",
    is_show: true,
  },
  {
    id: 5,
    credential_id: "ORG-TECH-2025",
    slug: "hackathon-organization-award",
    name: "Finalist & Best Solution — Regional Software Hackathon",
    issuing_organization: "Palembang Tech Community",
    type: "award",
    category: "organization",
    url_credential: "https://github.com/mhmmadarifin27",
    issue_date: "2025-09-22",
    image: "/images/placeholder.webp",
    is_show: true,
  },
];

export const getAchievementsData = async ({
  category,
  search,
  type,
}: GetAchievementsDataProps) => {
  return MOCK_ACHIEVEMENTS.filter((item) => {
    if (category && item.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }
    if (type && item.type.toLowerCase() !== type.toLowerCase()) {
      return false;
    }
    if (
      search &&
      !item.name.toLowerCase().includes(search.toLowerCase()) &&
      !item.issuing_organization.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });
};

export const ACHIEVEMENT_TYPES = ["certificate", "badge", "award"];
export const ACHIEVEMENT_CATEGORIES = [
  "web",
  "mobile",
  "uiux",
  "organization",
];

export const getAchivementTypes = async () => {
  return ACHIEVEMENT_TYPES;
};

export const getAchivementCategories = async () => {
  return ACHIEVEMENT_CATEGORIES;
};
