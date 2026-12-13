"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineChevronLeft as PrevIcon,
  HiOutlineChevronRight as NextIcon,
  HiOutlineComputerDesktop as DesktopIcon,
  HiOutlineDevicePhoneMobile as MobileIcon,
  HiOutlineXMark as CloseIcon,
} from "react-icons/hi2";

import Image from "@/common/components/elements/Image";
import { ProjectGalleryItem } from "@/common/types/projects";

interface ProjectLightboxProps {
  slides: ProjectGalleryItem[];
  activeIndex: number | null;
  isId: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex: (index: number) => void;
}

const ProjectLightbox = ({
  slides,
  activeIndex,
  isId,
  onClose,
  onPrev,
  onNext,
  onSelectIndex,
}: ProjectLightboxProps) => {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  const activeSlide = activeIndex !== null ? slides[activeIndex] : null;

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {activeSlide && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-black/92 p-4 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-md sm:p-6"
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
                {activeIndex + 1} / {slides.length}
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
              onClick={onClose}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-primary hover:text-neutral-950"
              aria-label={isId ? "Tutup pratinjau" : "Close preview"}
            >
              <CloseIcon size={18} />
              <span className="sm:hidden">{isId ? "Tutup" : "Close"}</span>
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-3 flex w-full max-w-5xl flex-1 items-center justify-center"
          >
            {slides.length > 1 && (
              <button
                type="button"
                onClick={onPrev}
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

            {slides.length > 1 && (
              <button
                type="button"
                onClick={onNext}
                className="absolute right-0 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-primary hover:text-neutral-950 sm:right-2"
                aria-label={isId ? "Berikutnya" : "Next"}
              >
                <NextIcon size={22} />
              </button>
            )}
          </div>

          {/* Bottom Caption & Thumbnails */}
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

            {slides.length > 1 && (
              <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1 pt-1">
                {slides.map((slide, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => onSelectIndex(idx)}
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
    </AnimatePresence>,
    document.body,
  );
};

export default ProjectLightbox;
