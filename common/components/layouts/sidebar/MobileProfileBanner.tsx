"use client";

import React from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  BsGithub as GithubIcon,
  BsLinkedin as LinkedinIcon,
  BsInstagram as InstagramIcon,
} from "react-icons/bs";
import {
  HiOutlineDownload as DownloadIcon,
  HiOutlineMail as MailIcon,
} from "react-icons/hi";

import { Link } from "@/i18n/navigation";
import {
  CONTACT_EMAIL,
  SOCIAL_PROFILES,
  SocialKey,
} from "@/common/constants/socials";
import FlipAvatar from "../../elements/FlipAvatar";
import AnimatedBanner from "../../elements/AnimatedBanner";

const MOBILE_ICONS: Record<SocialKey, React.JSX.Element> = {
  github: <GithubIcon size={19} />,
  linkedin: <LinkedinIcon size={19} />,
  email: <MailIcon size={21} />,
  instagram: <InstagramIcon size={18} />,
};

const MOBILE_SOCIALS = SOCIAL_PROFILES.map((item) => ({
  name: item.name,
  href: item.href,
  icon: MOBILE_ICONS[item.key],
}));

const MobileProfileBanner = () => {
  const selectedLayoutSegment = useSelectedLayoutSegment();
  const isHomePage = !selectedLayoutSegment;
  const tHome = useTranslations("HomePage");
  const locale = useLocale();
  const isId = locale === "id";

  if (!isHomePage) return null;

  return (
    <div className="w-full lg:hidden">
      {/* Top Animated Pixel-Art Space/Earth Cover Banner */}
      <AnimatedBanner className="h-56 w-full sm:h-64" />

      {/* Profile Avatar + Identity + Socials + Bio */}
      <div className="relative bg-light/75 px-5 pt-5 pb-5 backdrop-blur-[2px] dark:bg-dark/75">
        {/* Centered Rounded-Square Flip Avatar (Click -> Pixel Batman!) */}
        <div className="relative z-10 mx-auto mb-3 w-fit rounded-2xl border-[3px] border-light bg-light shadow-md dark:border-dark dark:bg-dark">
          <FlipAvatar size={78} roundedClass="rounded-xl" />
        </div>

        {/* Name */}
        <div className="flex items-center justify-center text-center">
          <Link href="/">
            <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
              Muhammad Arifin
            </h1>
          </Link>
        </div>

        {/* Social Media Icons Row */}
        <div className="mt-3 flex items-center justify-center gap-4 text-neutral-500 dark:text-neutral-400">
          {MOBILE_SOCIALS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={
                social.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={social.name}
              className="transition-colors duration-200 hover:text-neutral-900 dark:hover:text-neutral-100"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Bio Intro Paragraph */}
        <p className="mt-4 text-justify text-sm leading-6 text-neutral-600 dark:text-neutral-300">
          {tHome("resume.paragraph_1")}
        </p>

        {/* Download CV & Contact Buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <a
            href="/cv/Muhammad-Arifin-CV.pdf"
            download="Muhammad-Arifin-CV.pdf"
            className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/15 px-4 py-2 text-xs font-semibold text-neutral-900 transition-all duration-200 hover:bg-primary hover:text-neutral-950 dark:text-primary dark:hover:text-neutral-950"
          >
            <DownloadIcon size={16} />
            <span>{isId ? "Unduh CV" : "Download CV"}</span>
          </a>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-neutral-100/80 px-4 py-2 text-xs font-semibold text-neutral-800 transition-all duration-200 hover:border-primary hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-neutral-100 dark:hover:border-primary dark:hover:text-primary"
          >
            <MailIcon size={16} />
            <span>{isId ? "Hubungi Saya" : "Contact Me"}</span>
          </a>
        </div>
      </div>

      {/* Diagonal Hatched Pattern Divider Band */}
      <div
        aria-hidden="true"
        className="h-6 w-full border-y border-neutral-200 dark:border-neutral-800"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(163, 163, 163, 0.16) 5px, rgba(163, 163, 163, 0.16) 6px)",
        }}
      />
    </div>
  );
};

export default MobileProfileBanner;
