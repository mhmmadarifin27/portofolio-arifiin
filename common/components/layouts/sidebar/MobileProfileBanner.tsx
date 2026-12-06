"use client";

import React from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";
import { MdVerified as VerifiedIcon } from "react-icons/md";
import {
  BsGithub as GithubIcon,
  BsLinkedin as LinkedinIcon,
  BsInstagram as InstagramIcon,
  BsTiktok as TiktokIcon,
} from "react-icons/bs";
import { HiOutlineMail as MailIcon } from "react-icons/hi";

import { Link } from "@/i18n/navigation";
import Image from "../../elements/Image";
import Tooltip from "../../elements/Tooltip";
import AnimatedBanner from "../../elements/AnimatedBanner";

const MOBILE_SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/mhmmadarifin27",
    icon: <GithubIcon size={19} />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/arifin27/",
    icon: <LinkedinIcon size={19} />,
  },
  {
    name: "Email",
    href: "mailto:mhmmadaarifin27@gmail.com",
    icon: <MailIcon size={21} />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/m_arifiin27/",
    icon: <InstagramIcon size={18} />,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@satriaabaharii/",
    icon: <TiktokIcon size={18} />,
  },
];

const MobileProfileBanner = () => {
  const selectedLayoutSegment = useSelectedLayoutSegment();
  const isHomePage = !selectedLayoutSegment;
  const tHome = useTranslations("HomePage");

  if (!isHomePage) return null;

  return (
    <div className="w-full lg:hidden">
      {/* Top Animated Pixel-Art Space/Earth Cover Banner */}
      <AnimatedBanner className="h-44 w-full" />

      {/* Profile Avatar + Identity + Socials + Bio */}
      <div className="relative bg-light/75 px-5 pb-5 backdrop-blur-[2px] dark:bg-dark/75">
        {/* Overlapping Rounded-Square Avatar */}
        <div className="relative z-10 -mt-10 mb-3 w-fit rounded-2xl border-[3px] border-light bg-light shadow-md dark:border-dark dark:bg-dark">
          <Image
            src="/images/arifin.jpg"
            width={78}
            height={78}
            alt="Muhammad Arifin"
            className="h-[78px] w-[78px] rounded-xl object-cover"
            rounded="rounded-xl"
          />
        </div>

        {/* Name & Verified Badge */}
        <div className="flex items-center gap-2">
          <Link href="/">
            <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
              Muhammad Arifin
            </h1>
          </Link>
          <Tooltip title="Verified">
            <VerifiedIcon size={18} className="text-blue-400" />
          </Tooltip>
        </div>

        {/* Social Media Icons Row */}
        <div className="mt-3 flex items-center gap-4 text-neutral-500 dark:text-neutral-400">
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
