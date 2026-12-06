"use client";

import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";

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
      {/* Compact Floating Top-Right Controls (Sound, Language & Theme) */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="fixed right-3 top-3 z-50 flex items-center gap-1.5 rounded-full border border-neutral-300/70 bg-light/75 p-1 shadow-lg shadow-black/10 backdrop-blur-xl dark:border-neutral-700/70 dark:bg-neutral-900/75 dark:shadow-black/40"
      >
        <SoundToggle compact />
        <IntlToggle />
        <ThemePalettePicker compact align="right" />
      </motion.div>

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
