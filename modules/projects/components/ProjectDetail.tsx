"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  HiOutlineBriefcase as RoleIcon,
  HiOutlineCalendarDays as CalendarIcon,
  HiOutlineCheckBadge as HighlightIcon,
  HiOutlineChevronLeft as PrevIcon,
  HiOutlineChevronRight as NextIcon,
  HiOutlineComputerDesktop as DesktopIcon,
  HiOutlineDevicePhoneMobile as MobileIcon,
  HiOutlineMagnifyingGlassPlus as ZoomIcon,
  HiOutlinePhoto as GalleryIcon,
  HiOutlineTag as CategoryIcon,
  HiOutlineXMark as CloseIcon,
} from "react-icons/hi2";

import Image from "@/common/components/elements/Image";
import MDXComponent from "@/common/components/elements/MDXComponent";
import { ProjectGalleryItem, ProjectItem } from "@/common/types/projects";
import { STACKS } from "@/common/constants/stacks";

import ProjectLink from "./ProjectLink";

type DeviceFilter = "all" | "desktop" | "mobile";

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

  const hasDesktop = allSlides.some((s) => (s.device ?? "desktop") === "desktop");
  const hasMobile = allSlides.some((s) => s.device === "mobile");

  const [deviceFilter, setDeviceFilter] = useState<DeviceFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleGallery = useMemo(() => {
    if (deviceFilter === "all") return allSlides;
    return allSlides.filter(
      (item) => (item.device ?? "desktop") === deviceFilter,
    );
  }, [allSlides, deviceFilter]);

  const openLightboxBySrc = useCallback(
    (src: string) => {
      const idx = allSlides.findIndex((s) => s.src === src);
      setLightboxIndex(idx >= 0 ? idx : 0);
    },
    [allSlides],
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + allSlides.length) % allSlides.length;
    });
  }, [allSlides.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % allSlides.length;
    });
  }, [allSlides.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeSlide =
    lightboxIndex !== null ? allSlides[lightboxIndex] : null;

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

      {/* Hero Cover Showcase (Clickable to Zoom) */}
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

      {/* Key Engineering Highlights Strip */}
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
      {allSlides.length > 1 && (
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <GalleryIcon size={20} className="text-primary" />
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                {isId
                  ? "Galeri Tampilan & Fitur"
                  : "Interface & Feature Gallery"}
              </h2>
              <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-neutral-900 dark:text-primary">
                {allSlides.length} {isId ? "Tangkapan" : "Screens"}
              </span>
            </div>

            {hasDesktop && hasMobile && (
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { key: "all", label: isId ? "Semua" : "All" },
                    { key: "desktop", label: "Desktop" },
                    { key: "mobile", label: "Mobile" },
                  ] as const
                ).map((tab) => {
                  const active = deviceFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setDeviceFilter(tab.key)}
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        active
                          ? "border-primary bg-primary text-neutral-950"
                          : "border-neutral-300 bg-neutral-100/70 text-neutral-700 hover:border-primary/70 dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300"
                      }`}
                    >
                      {tab.key === "desktop" && <DesktopIcon size={13} />}
                      {tab.key === "mobile" && <MobileIcon size={13} />}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleGallery.map((shot, idx) => {
              const isMobileShot = shot.device === "mobile";
              const shotTitle = isId && shot.title_id ? shot.title_id : shot.title;
              const shotCaption =
                isId && shot.caption_id ? shot.caption_id : shot.caption;

              return (
                <motion.button
                  key={shot.src}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.03 }}
                  onClick={() => openLightboxBySrc(shot.src)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-300/80 bg-neutral-100/70 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/70 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900/65"
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden ${
                      isMobileShot
                        ? "flex items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-950 p-3"
                        : "bg-neutral-200 dark:bg-neutral-950"
                    }`}
                  >
                    {isMobileShot ? (
                      <div className="h-full overflow-hidden rounded-[18px] border-2 border-neutral-600/80 bg-black shadow-2xl transition-transform duration-500 group-hover:scale-[1.04]">
                        <Image
                          src={shot.src}
                          alt={shotTitle}
                          width={320}
                          height={640}
                          className="h-full w-auto object-contain"
                        />
                      </div>
                    ) : (
                      <Image
                        src={shot.src}
                        alt={shotTitle}
                        width={640}
                        height={400}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    )}

                    {/* Device Badge */}
                    <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-neutral-950/75 px-2.5 py-0.5 text-[10.5px] font-medium text-neutral-100 backdrop-blur-md">
                      {isMobileShot ? (
                        <MobileIcon size={12} />
                      ) : (
                        <DesktopIcon size={12} />
                      )}
                      <span>{isMobileShot ? "Mobile" : "Desktop"}</span>
                    </span>

                    {/* Hover Zoom Badge */}
                    <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950/75 text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover:bg-primary group-hover:text-neutral-950 group-hover:opacity-100">
                      <ZoomIcon size={16} />
                    </span>
                  </div>

                  <div className="space-y-1 p-3.5">
                    <h3 className="text-sm font-semibold text-neutral-900 transition-colors group-hover:text-primary dark:text-neutral-100">
                      {shotTitle}
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {shotCaption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}

      {/* Full Markdown Case Study Documentation */}
      {displayContent ? (
        <article className="rounded-2xl border border-neutral-300/75 bg-neutral-100/55 p-6 leading-[1.85] text-neutral-700 backdrop-blur-sm dark:border-neutral-800/90 dark:bg-neutral-900/50 dark:text-neutral-300 sm:p-8">
          <div className="space-y-5">
            <MDXComponent>{displayContent}</MDXComponent>
          </div>
        </article>
      ) : null}

      {/* Full-Screen Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeSlide && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-black/92 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={isId ? "Pratinjau Gambar Proyek" : "Project Image Lightbox"}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-5xl items-center justify-between gap-4 text-neutral-200"
            >
              <div className="flex items-center gap-2.5 text-xs font-medium">
                <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white">
                  {lightboxIndex + 1} / {allSlides.length}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-neutral-300">
                  {activeSlide.device === "mobile" ? (
                    <MobileIcon size={13} />
                  ) : (
                    <DesktopIcon size={13} />
                  )}
                  <span>
                    {activeSlide.device === "mobile" ? "Mobile" : "Desktop"}
                  </span>
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-primary hover:text-neutral-950"
                aria-label={isId ? "Tutup pratinjau" : "Close preview"}
              >
                <CloseIcon size={20} />
              </button>
            </div>

            {/* Center Image Stage with Prev/Next */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative my-3 flex w-full max-w-5xl flex-1 items-center justify-center"
            >
              {allSlides.length > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  className="absolute left-0 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-primary hover:text-neutral-950 sm:left-2"
                  aria-label={isId ? "Sebelumnya" : "Previous"}
                >
                  <PrevIcon size={22} />
                </button>
              )}

              <motion.div
                key={activeSlide.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.18 }}
                className="flex max-h-[68vh] items-center justify-center px-12 sm:px-16"
              >
                <Image
                  src={activeSlide.src}
                  alt={
                    isId && activeSlide.title_id
                      ? activeSlide.title_id
                      : activeSlide.title
                  }
                  width={1440}
                  height={900}
                  className="max-h-[68vh] w-auto rounded-xl border border-white/10 object-contain shadow-2xl"
                />
              </motion.div>

              {allSlides.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  className="absolute right-0 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-primary hover:text-neutral-950 sm:right-2"
                  aria-label={isId ? "Berikutnya" : "Next"}
                >
                  <NextIcon size={22} />
                </button>
              )}
            </div>

            {/* Bottom Caption + Thumbnails */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl space-y-3 text-center"
            >
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white sm:text-base">
                  {isId && activeSlide.title_id
                    ? activeSlide.title_id
                    : activeSlide.title}
                </h3>
                <p className="mx-auto max-w-2xl text-xs leading-relaxed text-neutral-300">
                  {isId && activeSlide.caption_id
                    ? activeSlide.caption_id
                    : activeSlide.caption}
                </p>
              </div>

              {allSlides.length > 1 && (
                <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1 pt-1">
                  {allSlides.map((slide, idx) => {
                    const isSelected = idx === lightboxIndex;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                          isSelected
                            ? "scale-105 border-primary opacity-100"
                            : "border-white/15 opacity-55 hover:opacity-90"
                        }`}
                      >
                        <Image
                          src={slide.src}
                          alt={slide.title}
                          width={120}
                          height={72}
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
