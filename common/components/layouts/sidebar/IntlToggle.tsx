"use client";

import React, { useEffect, useState, useTransition } from "react";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import { useRouter as useNextRouter } from "next/navigation";
import { useRouter, usePathname } from "@/i18n/navigation";

const LOCALES = [
  { value: "en", flag: "🇺🇸" },
  { value: "id", flag: "🇮🇩" },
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

  // Prefetch the alternate locale URL using Next.js native router
  useEffect(() => {
    const otherLocale = currentLocale === "en" ? "id" : "en";
    const targetUrl = `/${otherLocale}${pathname === "/" ? "" : pathname}`;
    nextRouter.prefetch(targetUrl);
  }, [currentLocale, pathname, nextRouter]);

  const currentIndex = Math.max(
    0,
    LOCALES.findIndex((locale) => locale.value === activeLocale),
  );

  const nextLocaleObj = LOCALES[(currentIndex + 1) % LOCALES.length];
  const buttonWidth = 40;
  const totalWidth = buttonWidth * LOCALES.length;
  const slidePosition = currentIndex * buttonWidth;

  const handleLocaleChange = (nextLocale: "en" | "id") => {
    if (nextLocale === activeLocale) return;

    setActiveLocale(nextLocale);
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale, scroll: false });
    });
  };

  return (
    <div className="flex items-center justify-center">
      {/* Desktop Pill Switcher */}
      <div
        className="relative hidden items-center gap-1 rounded-full border-[1.5px] border-neutral-300 bg-neutral-100 p-1 dark:border-neutral-700 dark:bg-neutral-800 lg:flex"
        style={{ width: `${totalWidth + (LOCALES.length - 1) * 4 + 10}px` }}
      >
        <motion.div
          className="absolute bottom-1 top-1 w-10 rounded-full bg-primary"
          animate={{
            x: slidePosition + currentIndex * 4,
          }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 32,
          }}
        />

        {LOCALES.map((locale, index) => (
          <button
            key={locale.value}
            type="button"
            onClick={() => handleLocaleChange(locale.value)}
            aria-label={`Switch language to ${locale.value.toUpperCase()}`}
            className="relative z-10 flex h-8 w-10 items-center justify-center transition duration-150 hover:scale-110 active:scale-90"
          >
            <motion.span
              className="flex flex-col items-center justify-center text-xs font-medium"
              animate={{
                color: currentIndex === index ? "#121212" : "#737373",
              }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {locale.flag}
            </motion.span>
          </button>
        ))}
      </div>

      {/* Mobile Compact Flag Switcher */}
      <button
        type="button"
        onClick={() => handleLocaleChange(nextLocaleObj.value)}
        aria-label={`Switch language to ${nextLocaleObj.value.toUpperCase()}`}
        className="flex items-center gap-2 rounded-full border-[1.5px] border-neutral-300 bg-neutral-100 p-1 transition duration-150 hover:scale-110 active:scale-95 dark:border-neutral-700 dark:bg-neutral-800 lg:hidden"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs text-dark">
          {nextLocaleObj.flag}
        </span>
      </button>
    </div>
  );
};

export default IntlToggle;
