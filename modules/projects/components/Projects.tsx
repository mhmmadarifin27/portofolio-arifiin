"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  HiChevronDown as ChevronDownIcon,
  HiChevronUp as ChevronUpIcon,
} from "react-icons/hi";

import ProjectCard from "./ProjectCard";
import EmptyState from "@/common/components/elements/EmptyState";
import { ProjectItem } from "@/common/types/projects";
import { PROJECTS_DATA } from "@/services/projects";

const INITIAL_VISIBLE = 4;

type FilterKey = "all" | "web" | "mobile" | "ecommerce" | "uiux";

const FILTER_OPTIONS: { key: FilterKey; labelEn: string; labelId: string }[] = [
  { key: "all", labelEn: "All Projects", labelId: "Semua Proyek" },
  { key: "web", labelEn: "Web & SaaS", labelId: "Web & SaaS" },
  { key: "mobile", labelEn: "Mobile App", labelId: "Aplikasi Mobile" },
  { key: "uiux", labelEn: "UI/UX Design", labelId: "Desain UI/UX" },
  { key: "ecommerce", labelEn: "E-Commerce", labelId: "E-Commerce" },
];

const matchesFilter = (item: ProjectItem, filter: FilterKey): boolean => {
  if (filter === "all") return true;
  if (filter === "web") {
    return (
      item.category === "Web Platform" || item.category === "SaaS / HealthTech"
    );
  }
  if (filter === "mobile") return item.category === "Mobile App";
  if (filter === "uiux") return item.category === "UI/UX Design";
  if (filter === "ecommerce") return item.category === "E-Commerce";
  return true;
};

const Projects = () => {
  const t = useTranslations("ProjectsPage");
  const locale = useLocale();
  const isId = locale === "id";
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [showAll, setShowAll] = useState(false);

  const sortedProjects = useMemo(() => {
    return PROJECTS_DATA.filter((item: ProjectItem) => item?.is_show).sort(
      (a: ProjectItem, b: ProjectItem) => {
        if (a.is_featured && !b.is_featured) return -1;
        if (!a.is_featured && b.is_featured) return 1;
        return a.id - b.id;
      },
    );
  }, []);

  const filteredProjects = useMemo(() => {
    return sortedProjects.filter((item) => matchesFilter(item, activeFilter));
  }, [sortedProjects, activeFilter]);

  if (sortedProjects.length === 0) {
    return <EmptyState message={t("no_data")} />;
  }

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE);
  const hasMore = filteredProjects.length > INITIAL_VISIBLE;

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_OPTIONS.map((option) => {
          const count = sortedProjects.filter((item) =>
            matchesFilter(item, option.key),
          ).length;
          if (option.key !== "all" && count === 0) return null;

          const isActive = activeFilter === option.key;
          return (
            <button
              key={option.key}
              type="button"
              onClick={() => {
                setActiveFilter(option.key);
                setShowAll(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                isActive
                  ? "border-primary bg-primary text-neutral-950 shadow-sm"
                  : "border-neutral-300/80 bg-neutral-100/70 text-neutral-700 hover:border-primary/70 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300 dark:hover:border-primary/70 dark:hover:text-neutral-50"
              }`}
            >
              <span>{isId ? option.labelId : option.labelEn}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                  isActive
                    ? "bg-black/15 text-neutral-950"
                    : "bg-neutral-200/80 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, delay: index * 0.04 }}
              className="h-full"
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {hasMore && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100/80 px-5 py-2 text-xs font-semibold text-neutral-800 backdrop-blur-md transition-all duration-200 hover:border-primary hover:bg-primary/10 dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-neutral-200 dark:hover:border-primary dark:hover:text-primary"
          >
            {showAll ? (
              <>
                <span>{isId ? "Tampilkan Lebih Sedikit" : "Show Less"}</span>
                <ChevronUpIcon size={16} />
              </>
            ) : (
              <>
                <span>
                  {isId
                    ? `Lihat Semua Proyek (${filteredProjects.length})`
                    : `View All Projects (${filteredProjects.length})`}
                </span>
                <ChevronDownIcon size={16} />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;
