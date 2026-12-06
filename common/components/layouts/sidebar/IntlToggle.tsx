"use client";

import React, { useEffect, useState, useTransition } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import { useRouter as useNextRouter } from "next/navigation";
import { HiOutlineGlobeAlt as GlobeIcon } from "react-icons/hi";
import { useRouter, usePathname } from "@/i18n/navigation";

const LOCALES = [
  { value: "en", label: "EN" },
  { value: "id", label: "ID" },
] as const;

const IntlToggle = () => {
  const currentLocale = useLocale();
  const router = useRouter();
  const nextRouter = useNextRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const [activeLocale, setActiveLocale] = useState(currentLocale);

  useEffect(() => {
    setActiveLocale(currentLocale);
  }, [currentLocale]);

  useEffect(() => {
    const otherLocale = currentLocale === "en" ? "id" : "en";
    const targetUrl = `/${otherLocale}${pathname === "/" ? "" : pathname}`;
    nextRouter.prefetch(targetUrl);
  }, [currentLocale, pathname, nextRouter]);

  const nextLocaleObj = activeLocale === "en" ? LOCALES[1] : LOCALES[0];

  const handleLocaleChange = (nextLocale: "en" | "id") => {
    if (nextLocale === activeLocale) return;

    setActiveLocale(nextLocale);
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale, scroll: false });
    });
  };

  return (
    <div className="flex items-center justify-center">
      {/* Desktop Minimal Segmented EN / ID Switcher */}
      <div className="hidden items-center gap-0.5 rounded-full border border-neutral-300/80 bg-neutral-100/80 p-0.5 backdrop-blur-sm dark:border-neutral-700/80 dark:bg-neutral-950/60 lg:flex">
        <span className="pl-2 pr-1 text-neutral-500 dark:text-neutral-400">
          <GlobeIcon size={14} />
        </span>
        {LOCALES.map((locale) => {
          const isActive = activeLocale === locale.value;
          return (
            <button
              key={locale.value}
              type="button"
              onClick={() => handleLocaleChange(locale.value)}
              aria-label={`Switch language to ${locale.label}`}
              className={clsx(
                "relative rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide transition-colors duration-200",
                isActive
                  ? "text-neutral-950"
                  : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="desktop-lang-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-primary shadow-sm"
                />
              )}
              <span className="relative z-10">{locale.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mobile Compact EN / ID Button */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={() => handleLocaleChange(nextLocaleObj.value)}
        aria-label={`Switch language to ${nextLocaleObj.label}`}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-neutral-100 text-[11px] font-bold tracking-wider text-neutral-900 transition-colors hover:border-primary dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 lg:hidden"
      >
        {activeLocale.toUpperCase()}
      </motion.button>
    </div>
  );
};

export default IntlToggle;
