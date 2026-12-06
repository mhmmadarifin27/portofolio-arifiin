"use client";

import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";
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
  HiOutlinePaperAirplane as SendIcon,
  HiOutlineSparkles as SparklesIcon,
} from "react-icons/hi";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

const CONTACT_EMAIL = "mhmmadaarifin27@gmail.com";

const SOCIAL_BENTO = [
  {
    name: "GitHub",
    handle: "@mhmmadarifin27",
    taglineId: "Lihat kode & repositori",
    taglineEn: "Explore code & repos",
    href: "https://github.com/mhmmadarifin27",
    icon: <GithubIcon size={22} />,
    accentGlow: "group-hover:border-neutral-400 dark:group-hover:border-neutral-500",
  },
  {
    name: "LinkedIn",
    handle: "in/arifin27",
    taglineId: "Koneksi profesional",
    taglineEn: "Professional network",
    href: "https://www.linkedin.com/in/arifin27/",
    icon: <LinkedinIcon size={22} />,
    accentGlow: "group-hover:border-sky-400/70",
  },
  {
    name: "Instagram",
    handle: "@m_arifiin27",
    taglineId: "Aktivitas & keseharian",
    taglineEn: "Updates & daily stories",
    href: "https://www.instagram.com/m_arifiin27/",
    icon: <InstagramIcon size={22} />,
    accentGlow: "group-hover:border-pink-400/70",
  },
];

const Contact = () => {
  const t = useTranslations("ContactPage");
  const locale = useLocale();
  const isId = locale === "id";

  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">(
    "idle",
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setSubmitState("idle");
    try {
      const res = await axios.post("/api/email", data);
      if (res.status === 200) {
        setSubmitState("success");
        reset();
      } else {
        setSubmitState("error");
      }
    } catch {
      setSubmitState("error");
    } finally {
      setIsLoading(false);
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
      <div className="rounded-3xl border border-neutral-300/80 bg-neutral-100/70 p-6 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-900/65 sm:p-7">
        <div className="mb-5 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-neutral-900 dark:text-primary">
            <SparklesIcon size={18} />
          </span>
          <div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-50">
              {t("form.title")}
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {isId
                ? "Biasanya membalas dalam 1×24 jam."
                : "Usually replies within 24 hours."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="text-xs font-semibold text-neutral-700 dark:text-neutral-300"
              >
                {t("form.input_name")}
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder={isId ? "Nama kamu" : "Your name"}
                {...register("name", { required: true })}
                className="w-full rounded-xl border border-neutral-300/90 bg-light/90 px-4 py-2.5 text-sm text-neutral-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-neutral-700/80 dark:bg-neutral-950/70 dark:text-neutral-100"
              />
              {errors.name && (
                <p className="text-[11px] text-red-400">
                  {isId ? "*Nama wajib diisi" : "*Name is required"}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="text-xs font-semibold text-neutral-700 dark:text-neutral-300"
              >
                {t("form.input_email")}
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="nama@email.com"
                {...register("email", {
                  required: true,
                  pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                })}
                className="w-full rounded-xl border border-neutral-300/90 bg-light/90 px-4 py-2.5 text-sm text-neutral-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-neutral-700/80 dark:bg-neutral-950/70 dark:text-neutral-100"
              />
              {errors.email && (
                <p className="text-[11px] text-red-400">
                  {isId ? "*Email valid wajib diisi" : "*Valid email is required"}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="text-xs font-semibold text-neutral-700 dark:text-neutral-300"
            >
              {t("form.input_message")}
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder={
                isId
                  ? "Ceritakan singkat tentang proyek, jadwal, atau hal yang ingin didiskusikan..."
                  : "Tell me briefly about your project, timeline, or question..."
              }
              {...register("message", { required: true })}
              className="w-full resize-none rounded-xl border border-neutral-300/90 bg-light/90 px-4 py-3 text-sm text-neutral-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-neutral-700/80 dark:bg-neutral-950/70 dark:text-neutral-100"
            />
            {errors.message && (
              <p className="text-[11px] text-red-400">
                {isId ? "*Pesan wajib diisi" : "*Message is required"}
              </p>
            )}
          </div>

          {submitState === "success" && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {isId
                ? "Pesan berhasil terkirim! Terima kasih sudah menghubungi."
                : "Message sent successfully! Thanks for reaching out."}
            </div>
          )}

          {submitState === "error" && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-500">
              {t("error")}
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-neutral-950 shadow-md transition-all duration-200 hover:brightness-105 active:scale-[0.98] disabled:opacity-60 sm:w-auto"
            >
              <SendIcon size={16} className="rotate-45" />
              <span>
                {isLoading
                  ? isId
                    ? "Mengirim..."
                    : "Sending..."
                  : t("form.button")}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
