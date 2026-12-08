"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { BsGithub as GithubIcon } from "react-icons/bs";
import { FiExternalLink as LinkIcon } from "react-icons/fi";
import { SiFigma as FigmaIcon } from "react-icons/si";

interface ProjectLinkProps {
  title?: string;
  link_github?: string | null;
  link_demo?: string | null;
  link_figma?: string | null;
}

const ProjectLink = ({
  link_github,
  link_demo,
  link_figma,
}: ProjectLinkProps) => {
  const t = useTranslations("ProjectsPage");
  const locale = useLocale();
  const isId = locale === "id";

  if (!link_github && !link_demo && !link_figma) return null;

  const isFigmaProto = Boolean(link_demo?.includes("figma.com/proto"));

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {link_demo ? (
        <Link
          href={link_demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-neutral-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
        >
          {isFigmaProto ? <FigmaIcon size={14} /> : <LinkIcon size={15} />}
          <span>
            {isFigmaProto
              ? isId
                ? "Prototipe Figma"
                : "Figma Prototype"
              : t("live_demo_text")}
          </span>
        </Link>
      ) : null}

      {link_figma ? (
        <Link
          href={link_figma}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100/80 px-4 py-2 text-xs font-semibold text-neutral-800 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary dark:border-neutral-700 dark:bg-neutral-900/80 dark:text-neutral-100 dark:hover:border-primary dark:hover:text-primary"
        >
          <FigmaIcon size={14} />
          <span>{isId ? "Desain Figma" : "Figma Design"}</span>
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
