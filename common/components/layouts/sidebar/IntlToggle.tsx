"use client";

import React, { useEffect, useState, useTransition } from "react";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import { useRouter as useNextRouter } from "next/navigation";
import { useRouter, usePathname } from "@/i18n/navigation";

const IndonesiaFlag = () => (
  <svg viewBox="0 0 32 32" className="h-full w-full rounded-full">
    <clipPath id="id-flag-clip">
      <circle cx="16" cy="16" r="16" />
    </clipPath>
    <g clipPath="url(#id-flag-clip)">
      <rect width="32" height="16" y="0" fill="#dc2626" />
      <rect width="32" height="16" y="16" fill="#ffffff" />
    </g>
    <circle
      cx="16"
      cy="16"
      r="15.5"
      fill="none"
      stroke="rgba(163,163,163,0.45)"
      strokeWidth="1"
    />
  </svg>
);

const UsFlag = () => (
  <svg viewBox="0 0 32 32" className="h-full w-full rounded-full">
    <clipPath id="us-flag-clip">
      <circle cx="16" cy="16" r="16" />
    </clipPath>
    <g clipPath="url(#us-flag-clip)">
      <rect width="32" height="32" fill="#ffffff" />
      <rect width="32" height="3.2" y="0" fill="#dc2626" />
      <rect width="32" height="3.2" y="6.4" fill="#dc2626" />
      <rect width="32" height="3.2" y="12.8" fill="#dc2626" />
      <rect width="32" height="3.2" y="19.2" fill="#dc2626" />
      <rect width="32" height="3.2" y="25.6" fill="#dc2626" />
      <rect width="16" height="16" x="0" y="0" fill="#1d4ed8" />
      <circle cx="4" cy="4" r="1" fill="#ffffff" />
      <circle cx="8" cy="4" r="1" fill="#ffffff" />
      <circle cx="12" cy="4" r="1" fill="#ffffff" />
      <circle cx="6" cy="8" r="1" fill="#ffffff" />
      <circle cx="10" cy="8" r="1" fill="#ffffff" />
      <circle cx="4" cy="12" r="1" fill="#ffffff" />
      <circle cx="8" cy="12" r="1" fill="#ffffff" />
      <circle cx="12" cy="12" r="1" fill="#ffffff" />
    </g>
    <circle
      cx="16"
      cy="16"
      r="15.5"
      fill="none"
      stroke="rgba(163,163,163,0.45)"
      strokeWidth="1"
    />
  </svg>
);

const IntlToggle = () => {
  const currentLocale = useLocale();
  const router = useRouter();
  const nextRouter = useNextRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [pendingLocale, setPendingLocale] = useState<string | null>(null);

  const activeLocale = isPending && pendingLocale ? pendingLocale : currentLocale;
  const nextLocale = activeLocale === "en" ? "id" : "en";

  useEffect(() => {
    const otherLocale = currentLocale === "en" ? "id" : "en";
    const targetUrl = `/${otherLocale}${pathname === "/" ? "" : pathname}`;
    nextRouter.prefetch(targetUrl);
  }, [currentLocale, pathname, nextRouter]);

  const handleToggle = () => {
    setPendingLocale(nextLocale);
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale, scroll: false });
    });
  };

  const label =
    activeLocale === "id"
      ? "Bahasa Indonesia (Klik untuk English)"
      : "English (Click for Bahasa Indonesia)";

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300/90 bg-white p-1 shadow-sm transition-colors hover:border-primary dark:border-neutral-700 dark:bg-neutral-900 lg:h-9 lg:w-9"
    >
      {activeLocale === "id" ? <IndonesiaFlag /> : <UsFlag />}
    </motion.button>
  );
};

export default IntlToggle;
