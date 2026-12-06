"use client";

import React, { useState } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";
import { MdVerified as VerifiedIcon } from "react-icons/md";
import {
  HiChevronLeft as ChevronLeftIcon,
  HiChevronRight as ChevronRightIcon,
} from "react-icons/hi";
import {
  BsGithub as GithubIcon,
  BsLinkedin as LinkedinIcon,
  BsInstagram as InstagramIcon,
} from "react-icons/bs";
import { HiOutlineMail as MailIcon } from "react-icons/hi";

import { Link, useRouter } from "@/i18n/navigation";
import { MENU_ITEMS } from "@/common/constants/menu";
import {
  SectionId,
  scrollToSection,
  useActiveSection,
} from "@/hooks/useActiveSection";
import Image from "../../elements/Image";
import Tooltip from "../../elements/Tooltip";
import IntlToggle from "./IntlToggle";
import ThemePalettePicker from "./ThemePalettePicker";
import SoundToggle from "./SoundToggle";
import MobileNavbar from "./MobileNavbar";
import MobileProfileBanner from "./MobileProfileBanner";

const SIDEBAR_SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/mhmmadarifin27",
    icon: <GithubIcon size={15} />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/arifin27/",
    icon: <LinkedinIcon size={15} />,
  },
  {
    name: "Email",
    href: "mailto:mhmmadaarifin27@gmail.com",
    icon: <MailIcon size={17} />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/m_arifiin27/",
    icon: <InstagramIcon size={14} />,
  },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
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
    <header className="w-full lg:w-0">
      {/* Mobile Floating Dock & Top Quick Controls */}
      <MobileNavbar />

      {/* Mobile Profile Banner (Home Page Only) */}
      <MobileProfileBanner />

      {/* Desktop Half-Circle Right-Edge Arch Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 76 : 290 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 lg:flex"
      >
        <div
          className={clsx(
            "relative flex w-full flex-col justify-center border-y border-l border-neutral-300/80 bg-light/85 shadow-[-14px_0_44px_rgba(0,0,0,0.12)] backdrop-blur-2xl transition-all duration-300 dark:border-neutral-700/80 dark:bg-neutral-900/80 dark:shadow-[-16px_0_52px_rgba(0,0,0,0.65)]",
            isCollapsed
              ? "rounded-l-full py-8 pl-3 pr-2.5"
              : "rounded-l-[170px] py-10 pl-10 pr-5",
          )}
        >
          {/* Collapse / Expand Toggle Button at the Curved Apex */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCollapsed((prev) => !prev)}
            aria-label={isCollapsed ? "Buka sidebar" : "Tutup sidebar"}
            title={isCollapsed ? "Buka sidebar" : "Tutup sidebar"}
            className="absolute -left-4 top-1/2 z-40 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-300 bg-light text-neutral-800 shadow-lg transition-colors hover:border-primary hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-primary dark:hover:text-primary"
          >
            {isCollapsed ? (
              <ChevronLeftIcon size={18} />
            ) : (
              <ChevronRightIcon size={18} />
            )}
          </motion.button>

          {/* Profile Section */}
          <div
            className={clsx(
              "flex flex-col items-center text-center",
              isCollapsed ? "mb-3" : "mb-4",
            )}
          >
            <div className="relative">
              <Image
                src="/images/arifin.jpg"
                width={isCollapsed ? 42 : 76}
                height={isCollapsed ? 42 : 76}
                alt="Muhammad Arifin"
                className={clsx(
                  "border-2 border-primary/70 object-cover shadow-md transition-all duration-300",
                  isCollapsed
                    ? "h-10 w-10 rounded-full"
                    : "h-[76px] w-[76px] rounded-full hover:scale-105",
                )}
                rounded="rounded-full"
              />
              <span
                title="Available for work"
                className="absolute bottom-0 right-0 flex h-3 w-3"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-light bg-emerald-500 dark:border-neutral-900" />
              </span>
            </div>

            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                className="mt-2.5 space-y-0.5"
              >
                <div className="flex items-center justify-center gap-1.5">
                  <Link href="/">
                    <h2 className="text-sm font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
                      Muhammad Arifin
                    </h2>
                  </Link>
                  <Tooltip title="Verified">
                    <VerifiedIcon size={15} className="text-blue-400" />
                  </Tooltip>
                </div>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  Full-Stack Developer
                </p>
              </motion.div>
            )}
          </div>

          {/* Navigation Menu with Scroll-Spy (Distinctive Icon-Box + Active Rail) */}
          <nav
            aria-label="Desktop navigation"
            className={clsx(
              "relative flex flex-col gap-1.5",
              isCollapsed ? "items-center" : "w-full",
            )}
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
                  title={isCollapsed ? tNav(item.title) : undefined}
                  aria-current={isActive ? "page" : undefined}
                  className={clsx(
                    "group relative flex items-center transition-all duration-200",
                    isCollapsed
                      ? "h-10 w-10 justify-center rounded-xl"
                      : "gap-3 rounded-xl px-2.5 py-2 hover:translate-x-1",
                    isActive
                      ? "text-neutral-950 dark:text-neutral-50"
                      : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100",
                  )}
                >
                  {/* Animated Left Accent Bar */}
                  {isActive && !isCollapsed && (
                    <motion.span
                      layoutId="desktop-nav-rail"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                      className="absolute -left-2 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_10px_var(--theme-accent)]"
                    />
                  )}

                  {/* Icon Badge Box */}
                  <span
                    className={clsx(
                      "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200",
                      isActive
                        ? "border-primary bg-primary text-neutral-950 shadow-[0_0_14px_rgba(251,228,0,0.3)]"
                        : "border-neutral-300/70 bg-neutral-100/70 text-neutral-600 group-hover:border-primary/60 group-hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-950/60 dark:text-neutral-400 dark:group-hover:border-primary/60 dark:group-hover:text-primary",
                    )}
                  >
                    {item.icon}
                  </span>

                  {!isCollapsed && (
                    <span
                      className={clsx(
                        "relative z-10 flex-grow text-xs tracking-wide transition-all",
                        isActive ? "font-bold" : "font-medium",
                      )}
                    >
                      {tNav(item.title)}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Controls: Theme Palette, Sound, Language & Socials */}
          <div className="mt-4">
            {isCollapsed ? (
              <div className="flex flex-col items-center gap-2">
                <ThemePalettePicker compact align="right" />
                <SoundToggle compact />
              </div>
            ) : (
              <div className="space-y-3">
                <ThemePalettePicker />

                <div className="flex items-center justify-between gap-2">
                  <SoundToggle />
                  <IntlToggle />
                </div>

                <div className="flex items-center justify-center gap-2.5 pt-1 text-neutral-500 dark:text-neutral-400">
                  {SIDEBAR_SOCIALS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target={
                        social.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200/80 bg-neutral-100/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-800/50 dark:hover:border-primary dark:hover:text-primary"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.aside>
    </header>
  );
}
