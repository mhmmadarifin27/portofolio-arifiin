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
    name: "Bangkit Academy 2024 Mobile Development Graduate (Best Team Capstone)",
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
    credential_id: "DICODING-ANDROID-INT",
    slug: "belajar-pengembangan-aplikasi-android-intermediate",
    name: "Belajar Pengembangan Aplikasi Android Intermediate",
    issuing_organization: "Dicoding Indonesia",
    type: "certificate",
    category: "mobile",
    url_credential: "https://www.dicoding.com/",
    issue_date: "2024-11-10",
    image: "/images/placeholder.webp",
    is_show: true,
  },
  {
    id: 3,
    credential_id: "DICODING-REACT-EXPERT",
    slug: "menjadi-react-web-developer-expert",
    name: "Menjadi React Web Developer Expert",
    issuing_organization: "Dicoding Indonesia",
    type: "certificate",
    category: "frontend",
    url_credential: "https://www.dicoding.com/",
    issue_date: "2024-08-15",
    image: "/images/placeholder.webp",
    is_show: true,
  },
  {
    id: 4,
    credential_id: "PARTO-INTERN-2025",
    slug: "backend-golang-developer-internship",
    name: "Backend Golang Developer Internship Certificate",
    issuing_organization: "PT. Affan Technology Indonesia (Parto.id)",
    type: "award",
    category: "backend",
    url_credential: "https://parto.id/",
    issue_date: "2025-09-30",
    image: "/images/careers/parto-id.png",
    is_show: true,
  },
  {
    id: 5,
    credential_id: "HIMASI-UNJA-2025",
    slug: "head-of-technology-himasi-unja",
    name: "Head of Technology — Research & Technology Division",
    issuing_organization: "HIMASI Universitas Jambi",
    type: "badge",
    category: "organization",
    url_credential: "https://himasi.unja.ac.id/",
    issue_date: "2025-12-01",
    image: "/images/careers/himasi-unja.jpeg",
    is_show: true,
  },
  {
    id: 6,
    credential_id: "AMANAH-CORP-2024",
    slug: "mobile-developer-berbagi-link",
    name: "Mobile Developer Contribution Certificate (Berbagi.link)",
    issuing_organization: "PT. Amanah Karya Indonesia",
    type: "certificate",
    category: "mobile",
    url_credential: "https://amanahcorp.co.id/",
    issue_date: "2024-12-18",
    image: "/images/careers/amanah-karya-indonesia.jpeg",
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
  "frontend",
  "backend",
  "mobile",
  "organization",
];

export const getAchivementTypes = async () => {
  return ACHIEVEMENT_TYPES;
};

export const getAchivementCategories = async () => {
  return ACHIEVEMENT_CATEGORIES;
};
