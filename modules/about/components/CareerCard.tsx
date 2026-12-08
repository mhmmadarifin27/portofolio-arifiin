"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  BsListCheck as ResponsibilityIcon,
  BsBuildings as CompanyIcon,
  BsLightbulb as LearnIcon,
} from "react-icons/bs";
import { HiChevronRight as ChevronIcon } from "react-icons/hi";
import {
  HiOutlineMagnifyingGlassPlus as ZoomIcon,
  HiOutlinePhoto as PhotoIcon,
  HiOutlineRocketLaunch as ImpactIcon,
  HiOutlineXMark as CloseIcon,
} from "react-icons/hi2";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "next-intl";
import { differenceInMonths, differenceInYears, format } from "date-fns";

import SpotlightCard from "@/common/components/elements/SpotlightCard";
import { CareerDocItem, CareerProps } from "@/common/types/careers";

const CareerCard = ({
  position,
  company,
  logo,
  location,
  start_date,
  end_date,
  link,
  type,
  type_id,
  location_type,
  location_type_id,
  responsibilities,
  responsibilities_id,
  lessons_learned,
  lessons_learned_id,
  impact,
  impact_id,
  documentation,
}: CareerProps) => {
  const [isShowDetails, setIsShowDetails] = useState(false);
  const [activeDoc, setActiveDoc] = useState<CareerDocItem | null>(null);

  const locale = useLocale();
  const isId = locale === "id";

  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDoc]);

  const activeType = isId && type_id ? type_id : type;
  const activeLocationType =
    isId && location_type_id ? location_type_id : location_type;
  const activeResponsibilities =
    isId && responsibilities_id ? responsibilities_id : responsibilities;
  const activeLessons =
    isId && lessons_learned_id ? lessons_learned_id : lessons_learned;
  const activeImpact = isId && impact_id ? impact_id : impact;

  const startDate = new Date(start_date);
  const endDate = end_date ? new Date(end_date) : new Date();

  const durationYears = differenceInYears(endDate, startDate);
  const durationMonths = differenceInMonths(endDate, startDate) % 12;

  const yearText =
    locale === "en" ? `year${durationYears > 1 ? "s" : ""}` : "tahun";
  const monthText =
    locale === "en" ? `Month${durationMonths > 1 ? "s" : ""}` : "bulan";

  let durationText = "";
  if (durationYears > 0) {
    durationText += `${durationYears} ${yearText} `;
  }
  if (durationMonths > 0 || durationYears === 0) {
    durationText += `${durationMonths} ${monthText}`;
  }

  const hideText = locale === "en" ? "Hide" : "Sembunyikan";
  const showText = locale === "en" ? "Show" : "Tampilkan";
  const detailsText = locale === "en" ? "details" : "detail";

  const learnedLabel =
    locale === "en" ? "What I Learned" : "Apa yang saya pelajari";
  const impactLabel = locale === "en" ? "Impact" : "Dampak";
  const responsibilityLabel = locale === "en" ? "Responsibilities" : "Tugas";

  return (
    <SpotlightCard className="flex items-start gap-5 p-6">
      {logo ? (
        <Image
          width={60}
          height={60}
          src={logo}
          alt={company}
          unoptimized
          className="h-[60px] w-[60px] shrink-0 rounded-lg border-[1.5px] border-neutral-300 bg-white object-contain p-1 dark:border-neutral-700"
        />
      ) : (
        <CompanyIcon size={60} className="shrink-0 text-neutral-500" />
      )}

      <div className="min-w-0 flex-1 space-y-1">
        <h5>{position}</h5>
        <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
          <div className="flex flex-col gap-2 md:flex-row">
            <Link href={link || "#"} target="_blank">
              <span className="cursor-pointer hover:text-neutral-900 hover:underline hover:dark:text-neutral-50">
                {company}
              </span>
            </Link>
            <span className="hidden text-neutral-300 dark:text-neutral-700 md:block">
              •
            </span>
            <span>{location}</span>
          </div>

          <div className="flex flex-col gap-2 text-[13px] md:flex-row">
            <div className="flex gap-1 text-neutral-600 dark:text-neutral-400">
              <span>{format(startDate, "MMM yyyy")}</span> -{" "}
              <span>{end_date ? format(endDate, "MMM yyyy") : "Present"}</span>
            </div>

            <span className="hidden text-neutral-300 dark:text-neutral-700 md:block">
              •
            </span>
            <span className="text-neutral-500">{durationText}</span>

            <span className="hidden text-neutral-300 dark:text-neutral-700 md:block">
              •
            </span>
            <span className="text-neutral-600 dark:text-neutral-400">
              {activeType}
            </span>

            <span className="hidden text-neutral-300 dark:text-neutral-700 md:block">
              •
            </span>
            <span className="text-neutral-600 dark:text-neutral-400">
              {activeLocationType}
            </span>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setIsShowDetails(!isShowDetails)}
              className="-ml-1 flex items-center justify-center gap-x-1 transition duration-300 hover:text-neutral-800 dark:text-neutral-500 dark:hover:text-neutral-300"
            >
              <motion.span
                animate={{ rotate: isShowDetails ? 90 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="inline-block"
              >
                <ChevronIcon size={18} />
              </motion.span>
              <p className="text-sm font-medium">
                {isShowDetails ? hideText : showText} {detailsText}
              </p>
            </button>

            <AnimatePresence>
              {isShowDetails && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 py-3 leading-normal text-neutral-600 dark:text-neutral-400">
                    {/* Responsibilities Section */}
                    {activeResponsibilities &&
                      activeResponsibilities.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 font-semibold text-primary">
                            <ResponsibilityIcon size={16} />
                            <span className="text-xs uppercase tracking-wider">
                              {responsibilityLabel}
                            </span>
                          </div>
                          <ul className="space-y-1 text-xs leading-relaxed opacity-90">
                            {activeResponsibilities.map((item, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <span className="font-bold text-neutral-700 dark:text-neutral-300">
                                  ✓
                                </span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    {/* Lessons Learned & Impact Grid */}
                    <div className="grid grid-cols-1 gap-4 dark:border-neutral-800 sm:grid-cols-2 md:mt-4 md:border-t md:border-neutral-200 md:pt-4">
                      {/* What I Learned */}
                      {activeLessons && activeLessons.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 font-semibold text-primary">
                            <LearnIcon size={16} />
                            <span className="text-xs uppercase tracking-wider">
                              {learnedLabel}
                            </span>
                          </div>
                          <ul className="space-y-1 text-xs leading-relaxed opacity-90">
                            {activeLessons.map((item, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2"
                              >
                                <span className="font-bold text-neutral-700 dark:text-neutral-300">
                                  ✓
                                </span>{" "}
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Impact */}
                      {activeImpact && activeImpact.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 font-semibold text-primary dark:text-primary">
                            <ImpactIcon size={16} />
                            <span className="text-xs uppercase tracking-wider ">
                              {impactLabel}
                            </span>
                          </div>
                          <ul className="space-y-1 text-xs leading-relaxed opacity-90">
                            {activeImpact.map((item, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2"
                              >
                                <span className="font-bold text-neutral-700 dark:text-neutral-300">
                                  ✓
                                </span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Documentation Thumbnails */}
                    {documentation && documentation.length > 0 && (
                      <div className="space-y-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                        <div className="flex items-center gap-2 font-semibold text-primary">
                          <PhotoIcon size={16} />
                          <span className="text-xs uppercase tracking-wider">
                            {isId ? "Dokumentasi" : "Documentation"}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                          {documentation.map((doc) => {
                            const docCaption =
                              isId && doc.caption_id ? doc.caption_id : doc.caption;
                            return (
                              <button
                                key={doc.src}
                                type="button"
                                onClick={() => setActiveDoc(doc)}
                                title={docCaption}
                                className="group/doc relative h-16 w-24 overflow-hidden rounded-lg border border-neutral-300/80 bg-neutral-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary dark:border-neutral-700 dark:bg-neutral-900"
                              >
                                <Image
                                  src={doc.src}
                                  alt={docCaption}
                                  fill
                                  unoptimized
                                  sizes="96px"
                                  className="object-cover transition-transform duration-300 group-hover/doc:scale-110"
                                />
                                <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity duration-200 group-hover/doc:opacity-100">
                                  <ZoomIcon size={16} />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {activeDoc &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={() => setActiveDoc(null)}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-w-3xl flex-col items-center gap-3"
            >
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label={isId ? "Tutup foto" : "Close photo"}
                className="absolute -right-2 -top-11 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-primary hover:text-neutral-950"
              >
                <CloseIcon size={20} />
              </button>
              <Image
                src={activeDoc.src}
                alt={
                  isId && activeDoc.caption_id
                    ? activeDoc.caption_id
                    : activeDoc.caption
                }
                width={900}
                height={700}
                unoptimized
                className="max-h-[78vh] w-auto rounded-xl border border-white/15 object-contain shadow-2xl"
              />
              <p className="text-center text-xs text-neutral-200 sm:text-sm">
                {isId && activeDoc.caption_id
                  ? activeDoc.caption_id
                  : activeDoc.caption}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </SpotlightCard>
  );
};

export default CareerCard;
