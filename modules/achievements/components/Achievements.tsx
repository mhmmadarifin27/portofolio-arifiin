"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { AchievementItem } from "@/common/types/achievements";
import {
  MOCK_ACHIEVEMENTS,
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENT_TYPES,
} from "@/services/achievements";

import EmptyState from "@/common/components/elements/EmptyState";
import AchievementCard from "./AchievementCard";
import FilterHeader from "./FilterHeader";

const Achievements = () => {
  const t = useTranslations("AchievementsPage");

  const params = useSearchParams();

  const type = params.get("type");
  const category = params.get("category");
  const search = params.get("search");

  const filteredAchievements: AchievementItem[] = MOCK_ACHIEVEMENTS.filter(
    (item: AchievementItem) => {
      const matchesShow = item?.is_show;
      const matchesCategory =
        !category || item?.category.toLowerCase() === category.toLowerCase();
      const matchesType =
        !type || item?.type.toLowerCase() === type.toLowerCase();
      const matchesSearch =
        !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.issuing_organization.toLowerCase().includes(search.toLowerCase());

      return matchesShow && matchesType && matchesCategory && matchesSearch;
    },
  ).sort((a: AchievementItem, b: AchievementItem) => b.id - a.id);

  return (
    <section className="space-y-4">
      <FilterHeader
        categoryOptions={ACHIEVEMENT_CATEGORIES}
        typeOptions={ACHIEVEMENT_TYPES}
        totalData={filteredAchievements.length}
      />

      {filteredAchievements.length === 0 ? (
        <EmptyState message={t("no_data")} />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {filteredAchievements.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: index * 0.04 }}
            >
              <AchievementCard {...item} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Achievements;
