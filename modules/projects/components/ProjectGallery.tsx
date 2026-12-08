"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineComputerDesktop as DesktopIcon,
  HiOutlineDevicePhoneMobile as MobileIcon,
  HiOutlineMagnifyingGlassPlus as ZoomIcon,
  HiOutlinePhoto as GalleryIcon,
} from "react-icons/hi2";

import Image from "@/common/components/elements/Image";
import { ProjectGalleryItem } from "@/common/types/projects";

type DeviceFilter = "all" | "desktop" | "mobile";

interface ProjectGalleryProps {
  slides: ProjectGalleryItem[];
  isId: boolean;
  onSelectSlide: (src: string) => void;
}

const ProjectGallery = ({
  slides,
  isId,
  onSelectSlide,
}: ProjectGalleryProps) => {
  const [deviceFilter, setDeviceFilter] = useState<DeviceFilter>("all");

  const hasDesktop = slides.some((s) => (s.device ?? "desktop") === "desktop");
  const hasMobile = slides.some((s) => s.device === "mobile");

  const visibleGallery = useMemo(() => {
    if (deviceFilter === "all") return slides;
    return slides.filter((item) => (item.device ?? "desktop") === deviceFilter);
  }, [slides, deviceFilter]);

  if (slides.length <= 1) return null;

  return (
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <GalleryIcon size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            {isId ? "Galeri Tampilan & Fitur" : "Interface & Feature Gallery"}
          </h2>
          <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-neutral-900 dark:text-primary">
            {slides.length} {isId ? "Tangkapan" : "Screens"}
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
              onClick={() => onSelectSlide(shot.src)}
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

                <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-neutral-950/75 px-2.5 py-0.5 text-[10.5px] font-medium text-neutral-100 backdrop-blur-md">
                  {isMobileShot ? (
                    <MobileIcon size={12} />
                  ) : (
                    <DesktopIcon size={12} />
                  )}
                  <span>{isMobileShot ? "Mobile" : "Desktop"}</span>
                </span>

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
  );
};

export default ProjectGallery;
