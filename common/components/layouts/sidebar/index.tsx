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

import { Link } from "@/i18n/navigation";
import { MENU_ITEMS } from "@/common/constants/menu";
import Image from "../../elements/Image";
import Tooltip from "../../elements/Tooltip";
import Copyright from "../../elements/Copyright";
import IntlToggle from "./IntlToggle";
import ThemePalettePicker from "./ThemePalettePicker";
import SoundToggle from "./SoundToggle";
import MobileNavbar from "./MobileNavbar";
import MobileProfileBanner from "./MobileProfileBanner";

const SIDEBAR_SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/mhmmadarifin27",
    icon: <GithubIcon size={16} />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/arifin27/",
    icon: <LinkedinIcon size={16} />,
  },
  {
    name: "Email",
    href: "mailto:mhmmadaarifin27@gmail.com",
    icon: <MailIcon size={18} />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/m_arifiin27/",
    icon: <InstagramIcon size={15} />,
  },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const selectedLayoutSegment = useSelectedLayoutSegment();
  const pathname = selectedLayoutSegment ? `/${selectedLayoutSegment}` : "/";
  const tNav = useTranslations("Navigation");

  const filteredMenu = MENU_ITEMS.filter((item) => item.isShow);

  return (
    <header className="w-full lg:w-auto lg:shrink-0">
      {/* Mobile Floating Dock & Top Quick Controls */}
      <MobileNavbar />

      {/* Mobile Profile Banner (Home Page Only) */}
      <MobileProfileBanner />

      {/* Desktop Collapsible Floating Right Sidebar */}
      <motion.aside
        animate={{ width: isCollapsed ? 76 : 264 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        className="sticky top-6 z-20 hidden flex-col lg:flex"
      >
        <div className="relative flex flex-col rounded-2xl border border-neutral-300/75 bg-light/80 p-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-colors duration-300 dark:border-neutral-800/90 dark:bg-neutral-900/75 dark:shadow-[0_16px_44px_rgba(0,0,0,0.45)]">
          {/* Collapse / Expand Toggle Button on Left Edge */}
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            aria-label={isCollapsed ? "Buka sidebar" : "Tutup sidebar"}
            title={isCollapsed ? "Buka sidebar" : "Tutup sidebar"}
            className="absolute -left-3.5 top-8 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 bg-light text-neutral-700 shadow-md transition-all duration-200 hover:scale-110 hover:border-primary hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-primary dark:hover:text-primary"
          >
            {isCollapsed ? (
              <ChevronLeftIcon size={16} />
            ) : (
              <ChevronRightIcon size={16} />
            )}
          </button>

          {/* Profile Header */}
          <div
            className={clsx(
              "flex flex-col items-center text-center transition-all duration-200",
              isCollapsed ? "py-1" : "pb-4 pt-2",
            )}
          >
            <div className="relative">
              <Image
                src="/images/arifin.jpg"
                width={isCollapsed ? 44 : 84}
                height={isCollapsed ? 44 : 84}
                alt="Muhammad Arifin"
                className={clsx(
                  "border-2 border-neutral-300 object-cover transition-all duration-300 dark:border-neutral-700",
                  isCollapsed
                    ? "h-11 w-11 rounded-xl"
                    : "h-[84px] w-[84px] rounded-2xl hover:scale-105",
                )}
                rounded={isCollapsed ? "rounded-xl" : "rounded-2xl"}
              />
              {/* Pulsing Available Status Dot */}
              <span
                title="Available for work"
                className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-light bg-emerald-500 dark:border-neutral-900" />
              </span>
            </div>

            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 space-y-0.5"
              >
                <div className="flex items-center justify-center gap-1.5">
                  <Link href="/">
                    <h2 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                      Muhammad Arifin
                    </h2>
                  </Link>
                  <Tooltip title="Verified">
                    <VerifiedIcon size={16} className="text-blue-400" />
                  </Tooltip>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Full-Stack Developer
                </p>
              </motion.div>
            )}
          </div>

          <div className="my-2 border-t border-neutral-200/80 dark:border-neutral-800" />

          {/* Navigation Menu */}
          <nav aria-label="Desktop navigation" className="flex flex-col gap-1">
            {filteredMenu.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  title={isCollapsed ? tNav(item.title) : undefined}
                  aria-current={isActive ? "page" : undefined}
                  className={clsx(
                    "group relative flex items-center rounded-xl transition-all duration-200",
                    isCollapsed
                      ? "h-11 justify-center px-0"
                      : "gap-3 px-3.5 py-2.5",
                    isActive
                      ? "text-neutral-950 dark:text-neutral-50"
                      : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800/70 dark:hover:text-neutral-100",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-sidebar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl border border-primary/40 bg-primary/15 dark:bg-primary/15"
                    />
                  )}
                  <span
                    className={clsx(
                      "relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:-rotate-12",
                      isActive && "text-neutral-950 dark:text-primary",
                    )}
                  >
                    {item.icon}
                  </span>
                  {!isCollapsed && (
                    <span className="relative z-10 flex-grow text-sm font-medium">
                      {tNav(item.title)}
                    </span>
                  )}
                  {!isCollapsed && isActive && (
                    <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="my-3 border-t border-neutral-200/80 dark:border-neutral-800" />

          {/* Theme Palette Picker + Sound + Language Switcher */}
          {isCollapsed ? (
            <div className="flex flex-col items-center gap-2">
              <ThemePalettePicker compact align="right" />
              <SoundToggle compact />
            </div>
          ) : (
            <div className="space-y-3">
              <ThemePalettePicker />
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Sound
                </span>
                <SoundToggle />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Language
                </span>
                <IntlToggle />
              </div>

              {/* Compact Social Links */}
              <div className="flex items-center justify-center gap-3 pt-2 text-neutral-500 dark:text-neutral-400">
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
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200/80 bg-neutral-100/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-800/50 dark:hover:border-primary dark:hover:text-primary"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>

              <div className="pt-1">
                <Copyright />
              </div>
            </div>
          )}
        </div>
      </motion.aside>
    </header>
  );
}
