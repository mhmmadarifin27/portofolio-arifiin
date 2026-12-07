"use client";

import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { format, parseISO } from "date-fns";
import {
  HiOutlineSearch as SearchIcon,
  HiOutlineX as CloseIcon,
  HiOutlineExternalLink as ExternalIcon,
  HiOutlineCalendar as CalendarIcon,
  HiOutlineBadgeCheck as BadgeIcon,
  HiChevronDown as ChevronDownIcon,
  HiChevronUp as ChevronUpIcon,
} from "react-icons/hi";
import { BsArrowsFullscreen as ExpandIcon } from "react-icons/bs";

import Image from "@/common/components/elements/Image";
import EmptyState from "@/common/components/elements/EmptyState";
import { AchievementItem } from "@/common/types/achievements";
import {
  ACHIEVEMENT_CATEGORIES,
  MOCK_ACHIEVEMENTS,
} from "@/services/achievements";

const Achievements = () => {
  const t = useTranslations("AchievementsPage");
  const locale = useLocale();
  const isId = locale === "id";

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [previewItem, setPreviewItem] = useState<AchievementItem | null>(null);

  const INITIAL_VISIBLE = 4;

  const filteredCertificates = useMemo(() => {
    return MOCK_ACHIEVEMENTS.filter((item) => {
      if (!item.is_show) return false;
      const matchesCat =
        selectedCategory === "all" ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.issuing_organization.toLowerCase().includes(q) ||
        (item.credential_id?.toLowerCase().includes(q) ?? false);
      return matchesCat && matchesSearch;
    }).sort((a, b) => b.id - a.id);
  }, [selectedCategory, searchQuery]);

  const categories = ["all", ...ACHIEVEMENT_CATEGORIES];

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "all":
        return isId ? "Semua" : "All";
      case "web":
        return "Web / Full-Stack";
      case "mobile":
        return "Mobile";
      case "uiux":
        return "UI/UX";
      case "organization":
        return isId ? "Organisasi / Lomba" : "Org & Awards";
      default:
        return cat.charAt(0).toUpperCase() + cat.slice(1);
    }
  };
  const isFiltering = selectedCategory !== "all" || searchQuery.trim() !== "";
  const visibleCertificates =
    showAll || isFiltering
      ? filteredCertificates
      : filteredCertificates.slice(0, INITIAL_VISIBLE);
  const hasMore = !isFiltering && filteredCertificates.length > INITIAL_VISIBLE;

  if (MOCK_ACHIEVEMENTS.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300/90 bg-neutral-100/60 px-6 py-12 text-center backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-neutral-900 dark:text-primary">
          <BadgeIcon size={26} />
        </div>
        <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
          {isId
            ? "Koleksi Sertifikat Segera Hadir"
            : "Certificates Collection Coming Soon"}
        </h3>
        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
          {isId
            ? "Sertifikat, lisensi, dan kredensial profesional saya sedang dikurasi dan akan segera ditampilkan di sini."
            : "My verified certificates, licenses, and professional credentials are currently being curated and will be showcased here shortly."}
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* Redesigned Filter Bar: Pill Tabs + Instant Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-neutral-300/80 bg-neutral-100/70 p-3.5 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/60 sm:flex-row sm:items-center sm:justify-between">
        {/* Category Pill Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            const label = getCategoryLabel(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={clsx(
                  "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200",
                  active
                    ? "bg-primary text-neutral-950 shadow-sm"
                    : "bg-light/70 text-neutral-600 hover:bg-neutral-200/80 hover:text-neutral-900 dark:bg-neutral-950/50 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Compact Instant Search Input */}
        <div className="relative w-full sm:w-56">
          <SearchIcon
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isId ? "Cari sertifikat..." : "Search certificates..."}
            className="w-full rounded-full border border-neutral-300/80 bg-light py-1.5 pl-9 pr-8 text-xs text-neutral-900 outline-none transition-colors focus:border-primary dark:border-neutral-700 dark:bg-neutral-950/70 dark:text-neutral-100"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
            >
              <CloseIcon size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Count Info */}
      <div className="flex items-center justify-between px-1 text-xs text-neutral-500 dark:text-neutral-400">
        <span>
          {isId ? "Menampilkan" : "Showing"}{" "}
          <strong className="text-neutral-900 dark:text-neutral-100">
            {filteredCertificates.length}
          </strong>{" "}
          {isId ? "sertifikat" : "certificates"}
        </span>
      </div>

      {/* Redesigned Certificate Cards Grid */}
      {filteredCertificates.length === 0 ? (
        <EmptyState message={t("no_data")} />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleCertificates.map((item) => {
            const formattedDate = item.issue_date
              ? format(parseISO(item.issue_date), "MMM yyyy")
              : "";

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-300/80 bg-neutral-100/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/70 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900/60"
              >
                {/* Top Preview Banner */}
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  className="relative h-40 w-full overflow-hidden bg-neutral-200/60 text-left dark:bg-neutral-950/70"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={500}
                    height={260}
                    className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-light/90 px-3 py-1.5 text-xs font-semibold text-neutral-950 shadow">
                      <ExpandIcon size={12} />
                      <span>{isId ? "Pratinjau" : "Preview"}</span>
                    </span>
                  </div>

                  {/* Category Pill Badge */}
                  <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {item.category}
                  </span>
                </button>

                {/* Certificate Details */}
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                      <BadgeIcon size={14} className="shrink-0 text-primary" />
                      <span className="truncate">{item.issuing_organization}</span>
                    </div>
                    <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-neutral-900 transition-colors group-hover:text-primary-800 dark:text-neutral-100 dark:group-hover:text-primary">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-200/80 pt-3 text-xs dark:border-neutral-800">
                    <div className="flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400">
                      <CalendarIcon size={14} />
                      <span>{formattedDate}</span>
                    </div>

                    {item.url_credential && (
                      <a
                        href={item.url_credential}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-neutral-800 transition-colors hover:text-primary dark:text-neutral-200 dark:hover:text-primary"
                      >
                        <span>{t("show_credential")}</span>
                        <ExternalIcon size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-2">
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
                        ? `Lihat Semua Sertifikat (${filteredCertificates.length})`
                        : `View All Certificates (${filteredCertificates.length})`}
                    </span>
                    <ChevronDownIcon size={16} />
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}

      {/* Lightbox Image Preview Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-900 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
              >
                <CloseIcon size={18} />
              </button>
              <Image
                src={previewItem.image}
                alt={previewItem.name}
                width={900}
                height={550}
                className="max-h-[70vh] w-full object-contain bg-neutral-950"
              />
              <div className="flex flex-col gap-1 p-4 text-neutral-100 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-sm font-semibold">{previewItem.name}</h4>
                  <p className="text-xs text-neutral-400">
                    {previewItem.issuing_organization}
                    {previewItem.credential_id
                      ? ` • ID: ${previewItem.credential_id}`
                      : ""}
                  </p>
                </div>
                {previewItem.url_credential && (
                  <a
                    href={previewItem.url_credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-neutral-950 sm:mt-0"
                  >
                    <span>{t("show_credential")}</span>
                    <ExternalIcon size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
