import { useTranslations } from "next-intl";
import AnimatedBanner from "@/common/components/elements/AnimatedBanner";

const Introduction = () => {
  const t = useTranslations("HomePage");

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
        </div>
      </div>
    </section>
  );
};

export default Introduction;
