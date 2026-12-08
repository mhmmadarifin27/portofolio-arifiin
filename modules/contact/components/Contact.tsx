"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import {
  CONTACT_EMAIL,
  SOCIAL_PROFILES,
  SocialKey,
} from "@/common/constants/socials";
import {
  BsGithub as GithubIcon,
  BsLinkedin as LinkedinIcon,
  BsInstagram as InstagramIcon,
  BsArrowUpRight as ArrowUpRightIcon,
} from "react-icons/bs";
import {
  HiOutlineMail as MailIcon,
  HiOutlineClipboardCopy as CopyIcon,
  HiCheck as CheckIcon,
} from "react-icons/hi";
import ContactForm from "./ContactForm";

const SOCIAL_BENTO_ICONS: Partial<Record<SocialKey, React.JSX.Element>> = {
  github: <GithubIcon size={22} />,
  linkedin: <LinkedinIcon size={22} />,
  instagram: <InstagramIcon size={22} />,
};

const SOCIAL_BENTO = SOCIAL_PROFILES.filter((item) => item.key !== "email").map(
  (item) => ({
    ...item,
    icon: SOCIAL_BENTO_ICONS[item.key],
  }),
);

const Contact = () => {
  const locale = useLocale();
  const isId = locale === "id";

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <div className="space-y-5">
      {/* 1. Hero Call-to-Action Banner Card */}
      <div className="relative overflow-hidden rounded-3xl border border-neutral-300/80 bg-neutral-100/75 p-6 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-900/70 sm:p-8">
        {/* Ambient Accent Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-lg space-y-3">
            <h3 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-3xl">
              {isId
                ? "Punya ide proyek keren? Mari wujudkan bersama."
                : "Have a great project in mind? Let's build it."}
            </h3>
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {isId
                ? "Tersedia untuk pengembangan aplikasi web (Next.js, Laravel), mobile (Flutter), maupun desain UI/UX."
                : "Available for web apps (Next.js, Laravel), mobile apps (Flutter), and end-to-end UI/UX engineering."}
            </p>
          </div>

          {/* Direct Email Quick Actions */}
          <div className="flex flex-col gap-2.5 sm:flex-row md:flex-col">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-primary/20 transition-all duration-200 hover:scale-[1.02] hover:brightness-105 active:scale-95"
            >
              <MailIcon size={18} />
              <span>{isId ? "Kirim Email Langsung" : "Email Me Directly"}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-neutral-300 bg-light/90 px-4 py-2.5 text-xs font-medium text-neutral-800 transition-all duration-200 hover:border-primary dark:border-neutral-700 dark:bg-neutral-950/70 dark:text-neutral-200 dark:hover:border-primary"
            >
              {copied ? (
                <>
                  <CheckIcon size={15} className="text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {isId ? "Email tersalin!" : "Email copied!"}
                  </span>
                </>
              ) : (
                <>
                  <CopyIcon size={15} />
                  <span>{CONTACT_EMAIL}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Interactive 3-Column Social Bento Grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {SOCIAL_BENTO.map((item) => (
          <motion.a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-neutral-300/80 bg-neutral-100/70 p-4 backdrop-blur-md transition-colors duration-200 dark:border-neutral-800 dark:bg-neutral-900/60 ${item.accentGlow}`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-300/80 bg-light text-neutral-800 transition-colors group-hover:border-primary group-hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-950/80 dark:text-neutral-200 dark:group-hover:border-primary dark:group-hover:text-primary">
                {item.icon}
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-200/70 text-neutral-500 transition-all duration-200 group-hover:bg-primary group-hover:text-neutral-950 dark:bg-neutral-800 dark:text-neutral-400">
                <ArrowUpRightIcon
                  size={13}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-50">
                  {item.name}
                </h4>
                <span className="truncate text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                  {item.handle}
                </span>
              </div>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {isId ? item.taglineId : item.taglineEn}
              </p>
            </div>
          </motion.a>
        ))}
      </div>

      {/* 3. Sleek Full-Width Message Form Card */}
      <ContactForm />
    </div>
  );
};

export default Contact;
