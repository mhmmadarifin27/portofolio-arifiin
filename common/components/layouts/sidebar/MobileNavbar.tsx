"use client";

import React, { useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";
import { HiOutlineMenu as MenuIcon, HiOutlineX as CloseIcon } from "react-icons/hi";

import { useRouter } from "@/i18n/navigation";
import { MENU_ITEMS } from "@/common/constants/menu";
import {
  SectionId,
  scrollToSection,
  useActiveSection,
} from "@/hooks/useActiveSection";
import IntlToggle from "./IntlToggle";
import ThemePalettePicker from "./ThemePalettePicker";
import SoundToggle from "./SoundToggle";

const MobileNavbar = () => {
  const selectedLayoutSegment = useSelectedLayoutSegment();
  const isHomePage = !selectedLayoutSegment;
  const router = useRouter();
  const tNav = useTranslations("Navigation");

  const [activeSection, setActiveSection] = useActiveSection(isHomePage);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const filteredMenu = MENU_ITEMS.filter((item) => item.isShow);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const sectionId = href.replace(/^#/, "") as SectionId;
    if (isHomePage) {
      e.preventDefault();
      setActiveSection(sectionId);
      scrollToSection(sectionId);
    } else {
      e.preventDefault();
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <div className="lg:hidden">
      {/* Compact Floating Top-Right Hamburger Menu (expands Sound, Language & Theme) */}
      <div className="fixed right-3 top-3 z-50 flex flex-col items-end gap-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Tutup menu pengaturan" : "Buka menu pengaturan"}
          aria-expanded={isMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300/80 bg-light/85 text-neutral-800 shadow-lg shadow-black/10 backdrop-blur-xl transition-colors hover:border-primary dark:border-neutral-700/80 dark:bg-neutral-900/85 dark:text-neutral-100 dark:shadow-black/40"
        >
          {isMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </motion.button>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scaleY: 0.7 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -12, scaleY: 0.7 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              className="flex flex-col items-center gap-2 rounded-full border border-neutral-300/80 bg-light/90 p-1.5 shadow-xl shadow-black/15 backdrop-blur-xl dark:border-neutral-700/80 dark:bg-neutral-900/90 dark:shadow-black/50"
            >
              <SoundToggle compact />
              <IntlToggle />
              <ThemePalettePicker compact align="right" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Bottom Spotlight / Lamp Dock Navbar with Scroll-Spy */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
        <motion.nav
          aria-label="Mobile floating navigation"
          initial={{ y: 80, opacity: 0, scale: 0.92 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 26,
            delay: 0.06,
          }}
          className="pointer-events-auto relative grid h-16 w-full max-w-[360px] grid-cols-5 overflow-hidden rounded-2xl border border-neutral-300/80 bg-light/90 shadow-[0_14px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl dark:border-neutral-800 dark:bg-[#141414]/95 dark:shadow-[0_16px_44px_rgba(0,0,0,0.75)]"
        >
          {filteredMenu.map((item) => {
            const sectionId = item.href.replace(/^#/, "") as SectionId;
            const isActive = isHomePage
              ? activeSection === sectionId
              : selectedLayoutSegment === "projects" &&
                sectionId === "projects";

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-label={tNav(item.title)}
                aria-current={isActive ? "page" : undefined}
                className="relative flex h-full w-full items-center justify-center focus:outline-none"
              >
                {/* Sliding Lamp Bar + Trapezoid Spotlight Cone */}
                {isActive && (
                  <motion.div
                    layoutId="mobile-lamp-spotlight"
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 28,
                    }}
                    className="pointer-events-none absolute inset-0 flex flex-col items-center"
                  >
                    <span className="h-[3px] w-9 rounded-b-full bg-neutral-900 shadow-[0_2px_10px_rgba(0,0,0,0.35)] dark:bg-white dark:shadow-[0_0_12px_rgba(255,255,255,0.95),0_2px_18px_rgba(255,255,255,0.65)]" />
                    <span
                      className="h-full w-[62px] bg-gradient-to-b from-neutral-900/20 via-neutral-900/5 to-transparent dark:from-white/30 dark:via-white/10 dark:to-white/[0.02]"
                      style={{
                        clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
                      }}
                    />
                    <span className="absolute bottom-0 h-5 w-12 rounded-full bg-neutral-900/10 blur-md dark:bg-white/25" />
                  </motion.div>
                )}

                {/* Navigation Icon */}
                <motion.span
                  whileTap={{ scale: 0.85 }}
                  animate={isActive ? { scale: 1.12, y: 1 } : { scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  className={clsx(
                    "relative z-10 flex items-center justify-center transition-colors duration-200",
                    isActive
                      ? "text-neutral-950 dark:text-white dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]"
                      : "text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300",
                  )}
                >
                  {item.icon}
                </motion.span>
              </a>
            );
          })}
        </motion.nav>
      </div>
    </div>
  );
};

export default MobileNavbar;
