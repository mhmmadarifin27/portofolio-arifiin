import { useTranslations } from "next-intl";

const Story = () => {
  const t = useTranslations("AboutPage");

  const paragraphData = [
    { index: 1 },
    { index: 2 },
    { index: 3 },
    { index: 4 },
  ];

  return (
    <section className="space-y-4 text-justify leading-7 text-neutral-800 dark:text-neutral-300">
      {paragraphData.map((paragraph) => (
        <div key={paragraph.index}>
          {t(`resume.paragraph_${paragraph.index}`)}
        </div>
      ))}
      <div className="pt-1 font-serif text-xl font-medium italic text-neutral-900 dark:text-neutral-100">
        Muhammad Arifin
      </div>
    </section>
  );
};

export default Story;
