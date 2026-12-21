"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";
import {
  HiOutlinePaperAirplane as SendIcon,
  HiOutlineSparkles as SparklesIcon,
} from "react-icons/hi";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

const ContactForm = () => {
  const t = useTranslations("ContactPage");
  const locale = useLocale();
  const isId = locale === "id";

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

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setSubmitState("idle");
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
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
              className="w-full rounded-xl border border-neutral-300/90 bg-light/90 px-4 py-2.5 text-base text-neutral-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-neutral-700/80 dark:bg-neutral-950/70 dark:text-neutral-100 sm:text-sm"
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
              className="w-full rounded-xl border border-neutral-300/90 bg-light/90 px-4 py-2.5 text-base text-neutral-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-neutral-700/80 dark:bg-neutral-950/70 dark:text-neutral-100 sm:text-sm"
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
            className="w-full resize-none rounded-xl border border-neutral-300/90 bg-light/90 px-4 py-3 text-base text-neutral-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-neutral-700/80 dark:bg-neutral-950/70 dark:text-neutral-100 sm:text-sm"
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
  );
};

export default ContactForm;
