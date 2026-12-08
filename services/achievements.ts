import { AchievementItem } from "@/common/types/achievements";

interface GetAchievementsDataProps {
  category?: string;
  search?: string;
  type?: string;
}

export const MOCK_ACHIEVEMENTS: AchievementItem[] = [];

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

export const getAchievementTypes = async () => {
  return ACHIEVEMENT_TYPES;
};

export const getAchievementCategories = async () => {
  return ACHIEVEMENT_CATEGORIES;
};
