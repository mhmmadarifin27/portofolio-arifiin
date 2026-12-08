"use client";

import { useCallback, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  HiOutlineBriefcase as RoleIcon,
  HiOutlineCalendarDays as CalendarIcon,
  HiOutlineCheckBadge as HighlightIcon,
  HiOutlineMagnifyingGlassPlus as ZoomIcon,
  HiOutlineTag as CategoryIcon,
} from "react-icons/hi2";

import Image from "@/common/components/elements/Image";
import MDXComponent from "@/common/components/elements/MDXComponent";
import { ProjectGalleryItem, ProjectItem } from "@/common/types/projects";
import { STACKS } from "@/common/constants/stacks";

import ProjectLink from "./ProjectLink";
import ProjectGallery from "./ProjectGallery";
import ProjectLightbox from "./ProjectLightbox";

const ProjectDetail = ({
  title,
  title_id,
  category,
  role,
  role_id,
  year,
  image,
  stacks,
  highlights,
  highlights_id,
  gallery,
  link_demo,
  link_github,
  link_figma,
  content,
  content_id,
}: ProjectItem) => {
  const t = useTranslations("ProjectsPage");
  const locale = useLocale();
  const isId = locale === "id";

  const displayTitle = isId && title_id ? title_id : title;
  const displayRole = isId && role_id ? role_id : role;
  const displayHighlights =
    isId && highlights_id?.length ? highlights_id : highlights;
  const displayContent = isId && content_id ? content_id : content;

  const allSlides = useMemo<ProjectGalleryItem[]>(() => {
    if (gallery && gallery.length > 0) return gallery;
    return [
      {
        src: image,
        title: displayTitle,
        title_id: displayTitle,
        caption: displayTitle,
        caption_id: displayTitle,
        device: "desktop",
      },
    ];
  }, [gallery, image, displayTitle]);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightboxBySrc = useCallback(
    (src: string) => {
      const idx = allSlides.findIndex((s) => s.src === src);
      setLightboxIndex(idx >= 0 ? idx : 0);
    },
    [allSlides],
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + allSlides.length) % allSlides.length,
    );
  }, [allSlides.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % allSlides.length,
    );
  }, [allSlides.length]);

  return (
    <div className="space-y-8 pb-8">
      {/* Meta Info & Action Buttons Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-300/80 bg-neutral-100/70 p-4 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/60 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
          {category && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 font-semibold text-neutral-900 dark:text-primary">
              <CategoryIcon size={14} />
              <span>{category}</span>
            </span>
          )}
          {displayRole && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300/80 bg-white/80 px-3 py-1 font-medium dark:border-neutral-700 dark:bg-neutral-950/60">
              <RoleIcon size={14} className="text-primary" />
              <span>{displayRole}</span>
            </span>
          )}
          {year && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300/80 bg-white/80 px-3 py-1 font-medium dark:border-neutral-700 dark:bg-neutral-950/60">
              <CalendarIcon size={14} className="text-primary" />
              <span>{year}</span>
            </span>
          )}
        </div>

        <ProjectLink
          title={displayTitle}
          link_demo={link_demo}
          link_github={link_github}
          link_figma={link_figma}
        />
      </div>

      {/* Tech Stack Pills */}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          {t("tech_stack")}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {stacks.map((stack: string, index: number) => {
            const stackData = STACKS[stack];
            if (!stackData) return null;

            return (
              <div
                key={index}
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-300/80 bg-neutral-100/80 px-3 py-1.5 text-xs font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/75 dark:text-neutral-200"
              >
                <span
                  className={`inline-flex scale-[0.72] items-center justify-center ${stackData.color}`}
                >
                  {stackData.icon}
                </span>
                <span>{stack}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hero Cover Showcase */}
      <button
        type="button"
        onClick={() => openLightboxBySrc(image)}
        className="group relative block w-full overflow-hidden rounded-2xl border border-neutral-300/80 bg-neutral-200 text-left shadow-md transition-all duration-300 hover:border-primary/70 dark:border-neutral-800 dark:bg-neutral-950"
        aria-label={isId ? "Perbesar gambar utama" : "Zoom cover image"}
      >
        <div className="aspect-[16/9] w-full overflow-hidden">
          <Image
            src={image}
            alt={displayTitle}
            width={1200}
            height={675}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-neutral-950/75 px-3 py-1.5 text-xs font-medium text-neutral-100 opacity-90 backdrop-blur-md transition-all duration-200 group-hover:bg-primary group-hover:text-neutral-950 group-hover:opacity-100">
          <ZoomIcon size={15} />
          <span>{isId ? "Perbesar Tampilan" : "Expand Preview"}</span>
        </div>
      </button>

      {/* Key Engineering Highlights */}
      {displayHighlights && displayHighlights.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {displayHighlights.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded-xl border border-neutral-300/75 bg-neutral-100/70 p-3.5 dark:border-neutral-800 dark:bg-neutral-900/60"
            >
              <HighlightIcon
                size={18}
                className="mt-0.5 shrink-0 text-primary"
              />
              <span className="text-xs font-medium leading-relaxed text-neutral-800 dark:text-neutral-200">
                {item}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Interactive Screenshot Gallery */}
      <ProjectGallery
        slides={allSlides}
        isId={isId}
        onSelectSlide={openLightboxBySrc}
      />

      {/* Full Markdown Case Study Documentation */}
      {displayContent ? (
        <article className="rounded-2xl border border-neutral-300/75 bg-neutral-100/55 p-6 leading-[1.85] text-neutral-700 backdrop-blur-sm dark:border-neutral-800/90 dark:bg-neutral-900/50 dark:text-neutral-300 sm:p-8">
          <div className="space-y-5">
            <MDXComponent>{displayContent}</MDXComponent>
          </div>
        </article>
      ) : null}

      {/* Full-Screen Lightbox Modal */}
      <ProjectLightbox
        slides={allSlides}
        activeIndex={lightboxIndex}
        isId={isId}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
};

export default ProjectDetail;
