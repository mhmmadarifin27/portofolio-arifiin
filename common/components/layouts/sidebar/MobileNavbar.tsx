"use client";

import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";
import { MdVerified as VerifiedIcon } from "react-icons/md";
import { BsArrowRightShort as ArrowIcon } from "react-icons/bs";

import { Link } from "@/i18n/navigation";
import { MENU_ITEMS } from "@/common/constants/menu";
import Image from "../../elements/Image";
import Copyright from "../../elements/Copyright";
import IntlToggle from "./IntlToggle";
import ThemeToggle from "./ThemeToggle";

const drawerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 340,
      damping: 28,
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.98,
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 26,
    },
  },
};

const MobileNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const selectedLayoutSegment = useSelectedLayoutSegment();
  const pathname = selectedLayoutSegment ? `/${selectedLayoutSegment}` : "/";
  const tNav = useTranslations("Navigation");

  const filteredMenu = MENU_ITEMS.filter((item) => item.isShow);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      {/* Fixed Animated Top Bar */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className={clsx(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          isScrolled || isOpen
            ? "border-b border-neutral-200/80 bg-light/85 shadow-md shadow-black/5 backdrop-blur-xl dark:border-neutral-800/80 dark:bg-dark/85 dark:shadow-black/30"
            : "border-b border-neutral-200/50 bg-light/95 backdrop-blur-md dark:border-neutral-800/60 dark:bg-dark/95",
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          {/* Brand Avatar + Name */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5"
          >
            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="rounded-full ring-2 ring-primary/60"
            >
              <Image
                src="/images/arifin.jpg"
                width={34}
                height={34}
                alt="Muhammad Arifin"
                className="h-[34px] w-[34px] rounded-full object-cover"
                rounded="rounded-full"
              />
            </motion.div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                Muhammad Arifin
              </span>
              <VerifiedIcon size={15} className="text-blue-400" />
            </div>
          </Link>

          {/* Right Controls: Locale, Theme, Animated Hamburger */}
          <div className="flex items-center gap-2.5">
            <IntlToggle />
            <ThemeToggle />

            <motion.button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen((prev) => !prev)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-neutral-100 text-neutral-900 transition-colors hover:border-primary dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
            >
              <div className="flex h-4 w-5 flex-col items-center justify-between">
                <motion.span
                  animate={
                    isOpen
                      ? { rotate: 45, y: 6.5, width: "100%" }
                      : { rotate: 0, y: 0, width: "100%" }
                  }
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className="block h-[2px] rounded-full bg-current"
                />
                <motion.span
                  animate={
                    isOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1, width: "75%" }
                  }
                  transition={{ duration: 0.18 }}
                  className="ml-auto block h-[2px] rounded-full bg-current"
                />
                <motion.span
                  animate={
                    isOpen
                      ? { rotate: -45, y: -6.5, width: "100%" }
                      : { rotate: 0, y: 0, width: "100%" }
                  }
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className="block h-[2px] rounded-full bg-current"
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Backdrop Blur Overlay + Animated Staggered Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            />

            <motion.nav
              key="mobile-nav-drawer"
              aria-label="Mobile navigation"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed left-3 right-3 top-[74px] z-50 max-h-[calc(100vh-92px)] overflow-y-auto rounded-2xl border border-neutral-200/90 bg-light/95 p-3 shadow-2xl backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-900/95"
            >
              <div className="flex flex-col gap-1">
                {filteredMenu.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.div key={item.href} variants={itemVariants}>
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={clsx(
                          "group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                          isActive
                            ? "text-neutral-950 dark:text-neutral-50"
                            : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/80 dark:hover:text-neutral-100",
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="mobile-drawer-active-pill"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-xl border border-primary/40 bg-primary/15 dark:bg-primary/10"
                          />
                        )}
                        <span
                          className={clsx(
                            "relative z-10 transition-transform duration-300 group-hover:-rotate-12",
                            isActive && "text-primary-800 dark:text-primary",
                          )}
                        >
                          {item.icon}
                        </span>
                        <span className="relative z-10 flex-grow">
                          {tNav(item.title)}
                        </span>
                        {isActive ? (
                          <span className="relative z-10 flex items-center gap-1.5">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                            <ArrowIcon
                              size={20}
                              className="text-neutral-600 dark:text-primary"
                            />
                          </span>
                        ) : (
                          <ArrowIcon
                            size={18}
                            className="relative z-10 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-60"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                variants={itemVariants}
                className="mt-3 border-t border-neutral-200 pt-3 dark:border-neutral-800"
              >
                <Copyright />
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNavbar;
