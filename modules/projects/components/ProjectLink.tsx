"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { BsGithub as GithubIcon } from "react-icons/bs";
import { FiExternalLink as LinkIcon } from "react-icons/fi";

interface ProjectLinkProps {
  title?: string;
  link_github?: string | null;
  link_demo?: string | null;
}

const ProjectLink = ({ link_github, link_demo }: ProjectLinkProps) => {
  const t = useTranslations("ProjectsPage");

  if (!link_github && !link_demo) return null;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {link_demo ? (
        <Link
          href={link_demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-neutral-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
        >
          <LinkIcon size={15} />
          <span>{t("live_demo_text")}</span>
        </Link>
      ) : null}

      {link_github ? (
        <Link
          href={link_github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100/80 px-4 py-2 text-xs font-semibold text-neutral-800 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary dark:border-neutral-700 dark:bg-neutral-900/80 dark:text-neutral-100 dark:hover:border-primary dark:hover:text-primary"
        >
          <GithubIcon size={15} />
          <span>{t("source_code_text")}</span>
        </Link>
      ) : null}
    </div>
  );
};

export default ProjectLink;
