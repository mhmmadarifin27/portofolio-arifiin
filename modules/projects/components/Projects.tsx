"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  HiChevronDown as ChevronDownIcon,
  HiChevronUp as ChevronUpIcon,
} from "react-icons/hi";

import ProjectCard from "./ProjectCard";
import EmptyState from "@/common/components/elements/EmptyState";
import { ProjectItem } from "@/common/types/projects";
import { MOCK_PROJECTS } from "@/services/projects";

const INITIAL_VISIBLE = 4;

const Projects = () => {
  const t = useTranslations("ProjectsPage");
  const locale = useLocale();
  const isId = locale === "id";
  const [showAll, setShowAll] = useState(false);

  const filteredProjects: ProjectItem[] = MOCK_PROJECTS.filter(
    (item: ProjectItem) => item?.is_show,
  ).sort((a: ProjectItem, b: ProjectItem) => {
    if (a.is_featured && !b.is_featured) return -1;
    if (!a.is_featured && b.is_featured) return 1;
    if (a.is_featured && b.is_featured) return a.id - b.id;
    return b.id - a.id;
  });

  if (filteredProjects.length === 0) {
    return <EmptyState message={t("no_data")} />;
  }

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE);
  const hasMore = filteredProjects.length > INITIAL_VISIBLE;

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: index * 0.04 }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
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
