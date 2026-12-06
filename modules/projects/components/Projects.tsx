"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import ProjectCard from "./ProjectCard";
import EmptyState from "@/common/components/elements/EmptyState";
import { ProjectItem } from "@/common/types/projects";
import { MOCK_PROJECTS } from "@/services/projects";

const Projects = () => {
  const t = useTranslations("ProjectsPage");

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

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {filteredProjects.map((project, index) => (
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
  );
};

export default Projects;
