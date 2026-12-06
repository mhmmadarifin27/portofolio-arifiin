"use client";

import React from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { MENU_ITEMS } from "@/common/constants/menu";
import IntlToggle from "./IntlToggle";
import ThemeToggle from "./ThemeToggle";

const MobileNavbar = () => {
  const selectedLayoutSegment = useSelectedLayoutSegment();
  const pathname = selectedLayoutSegment ? `/${selectedLayoutSegment}` : "/";
  const tNav = useTranslations("Navigation");

  const filteredMenu = MENU_ITEMS.filter((item) => item.isShow);

  return (
    <div className="lg:hidden">
      {/* Compact Floating Top-Right Controls (Language & Theme) */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="fixed right-3 top-3 z-50 flex items-center gap-1.5 rounded-full border border-neutral-300/70 bg-light/75 p-1 shadow-lg shadow-black/10 backdrop-blur-xl dark:border-neutral-700/70 dark:bg-neutral-900/75 dark:shadow-black/40"
      >
        <IntlToggle />
        <ThemeToggle />
      </motion.div>

      {/* Floating Bottom Animated Glass Dock Navbar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
        <motion.nav
          aria-label="Mobile floating navigation"
          initial={{ y: 80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 26,
            delay: 0.08,
          }}
          className="pointer-events-auto flex max-w-[calc(100vw-24px)] items-center gap-0.5 rounded-full border border-neutral-300/80 bg-light/85 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:border-neutral-700/80 dark:bg-neutral-900/85 dark:shadow-[0_14px_40px_rgba(0,0,0,0.65)] sm:gap-1"
        >
          {filteredMenu.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={tNav(item.title)}
                aria-current={isActive ? "page" : undefined}
                className="relative flex items-center justify-center rounded-full focus:outline-none"
              >
                <motion.div
                  whileTap={{ scale: 0.88 }}
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 450, damping: 25 }}
                  className={clsx(
                    "relative flex items-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-semibold transition-colors duration-200 sm:gap-1.5 sm:px-3.5 sm:py-2.5 sm:text-xs",
                    isActive
                      ? "text-dark"
                      : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100",
                  )}
                >
                  {/* Liquid Sliding Yellow Active Pill */}
                  {isActive && (
                    <motion.span
                      layoutId="floating-mobile-dock-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-primary shadow-[0_0_18px_rgba(251,228,0,0.45)]"
                    />
                  )}

                  {/* Icon */}
                  <motion.span
                    animate={
                      isActive
                        ? { scale: 1.08, rotate: [0, -8, 0] }
                        : { scale: 1, rotate: 0 }
                    }
                    transition={{ duration: 0.3 }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    {item.icon}
                  </motion.span>

                  {/* Smooth Expanding Active Label */}
                  <AnimatePresence mode="popLayout" initial={false}>
                    {isActive && (
                      <motion.span
                        key={item.title}
                        initial={{ opacity: 0, width: 0, x: -4 }}
                        animate={{ opacity: 1, width: "auto", x: 0 }}
                        exit={{ opacity: 0, width: 0, x: -4 }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="relative z-10 overflow-hidden whitespace-nowrap pr-0.5"
                      >
                        {tNav(item.title)}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </motion.nav>
      </div>
    </div>
  );
};

export default MobileNavbar;
