import { useLocale, useTranslations } from "next-intl";
import {
  HiOutlineDownload as DownloadIcon,
  HiOutlineMail as MailIcon,
} from "react-icons/hi";
import { CONTACT_EMAIL } from "@/common/constants/socials";
import AnimatedBanner from "@/common/components/elements/AnimatedBanner";

const Introduction = () => {
  const t = useTranslations("HomePage");
  const locale = useLocale();
  const isId = locale === "id";

  const paragraphData = [{ index: 1 }];

  return (
    <section className="space-y-4 bg-cover bg-no-repeat">
      {/* Animated Cover Banner above "Hi, I'm Muhammad Arifin" */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200 shadow-sm dark:border-neutral-800">
        <AnimatedBanner className="h-44 w-full sm:h-48" />
      </div>

      <div className="space-y-2 pt-1">
        <div className="text-3xl font-medium text-neutral-900 dark:text-neutral-50">
          <h1>{t("intro")}</h1>
        </div>

        <div className="space-y-4">
          <div className="mt-4 space-y-4 text-justify leading-7 text-neutral-600 dark:text-neutral-300">
            {paragraphData.map((paragraph) => (
              <div key={paragraph.index}>
                {t(`resume.paragraph_${paragraph.index}`)}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/cv/Muhammad-Arifin-CV.pdf"
              download="Muhammad-Arifin-CV.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/15 px-4 py-2 text-sm font-semibold text-neutral-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-neutral-950 dark:text-primary dark:hover:text-neutral-950"
            >
              <DownloadIcon size={17} />
              <span>{isId ? "Unduh CV" : "Download CV"}</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-neutral-100/80 px-4 py-2 text-sm font-semibold text-neutral-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-neutral-950 dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-neutral-100 dark:hover:border-primary dark:hover:text-primary"
            >
              <MailIcon size={17} />
              <span>{isId ? "Hubungi Saya" : "Contact Me"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
