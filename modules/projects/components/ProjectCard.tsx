"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { HiOutlineArrowSmRight as ViewIcon } from "react-icons/hi";
import { HiOutlinePhoto as GalleryIcon } from "react-icons/hi2";
import { TbPinnedFilled as PinIcon } from "react-icons/tb";

import Image from "@/common/components/elements/Image";
import SpotlightCard from "@/common/components/elements/SpotlightCard";
import Tooltip from "@/common/components/elements/Tooltip";
import { ProjectItem } from "@/common/types/projects";
import { STACKS } from "@/common/constants/stacks";

const ProjectCard = ({
  title,
  title_id,
  slug,
  category,
  description,
  description_id,
  image,
  stacks,
  gallery,
  link_demo,
  is_featured,
}: ProjectItem) => {
  const t = useTranslations("ProjectsPage");
  const locale = useLocale();
  const isId = locale === "id";

  const displayTitle = isId && title_id ? title_id : title;
  const displayDesc = isId && description_id ? description_id : description;
  const shotCount = gallery?.length ?? 0;

  return (
    <Link href={`/projects/${slug}`} className="block h-full">
      <SpotlightCard className="group relative flex h-full cursor-pointer flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primary/70 hover:shadow-lg hover:shadow-primary/10">
        {/* Top Cover Preview (16:9) */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-200 dark:bg-neutral-950">
          <Image
            src={image}
            alt={displayTitle}
            width={640}
            height={360}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />

          {/* Top-Left Category Badge */}
          {category && (
            <span className="absolute left-3 top-3 z-10 rounded-full border border-white/15 bg-neutral-950/75 px-2.5 py-1 text-[11px] font-medium tracking-wide text-neutral-100 backdrop-blur-md">
              {category}
            </span>
          )}

          {/* Top-Right Featured Pill */}
          {is_featured && (
            <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-neutral-950 shadow-sm">
              <PinIcon size={13} />
              <span>{isId ? "Unggulan" : "Featured"}</span>
            </div>
          )}

          {/* Bottom-Right Meta Badges (Live / Screenshots Count) */}
          <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1.5">
            {link_demo && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-neutral-950/80 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300 backdrop-blur-md">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Live
              </span>
            )}
            {shotCount > 1 && (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-neutral-950/80 px-2 py-0.5 text-[10.5px] font-medium text-neutral-200 backdrop-blur-md">
                <GalleryIcon size={12} />
                <span>{shotCount}</span>
              </span>
            )}
          </div>

          {/* Hover Overlay CTA */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/80 via-black/45 to-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-neutral-950 shadow-md transition-transform duration-300 group-hover:translate-y-0">
              <span>{t("view_project")}</span>
              <ViewIcon size={18} />
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div className="space-y-2">
            <h3 className="line-clamp-2 text-[16px] font-semibold leading-snug text-neutral-900 transition-colors duration-200 group-hover:text-primary dark:text-neutral-100">
              {displayTitle}
            </h3>
            <p className="line-clamp-3 text-[13.5px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              {displayDesc}
            </p>
          </div>

          {/* Footer: Tech Stack Icons + Arrow */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-neutral-200/80 pt-3.5 dark:border-neutral-800/80">
            <div className="flex flex-wrap items-center gap-1.5">
              {stacks.map((stack: string, index: number) => {
                const stackData = STACKS[stack];
                if (!stackData) return null;

                return (
                  <Tooltip title={stack} key={index}>
                    <div
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-200/90 bg-white/80 dark:border-neutral-800 dark:bg-neutral-950/70 ${stackData.color}`}
                    >
                      <span className="inline-flex scale-[0.65] items-center justify-center">
                        {stackData.icon}
                      </span>
                    </div>
                  </Tooltip>
                );
              })}
            </div>

            <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-medium text-neutral-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-primary dark:text-neutral-400">
              <span>{isId ? "Detail" : "Details"}</span>
              <ViewIcon size={16} />
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
};

export default ProjectCard;
