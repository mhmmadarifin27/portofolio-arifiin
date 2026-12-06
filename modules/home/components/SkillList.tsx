"use client";

import { useTranslations } from "next-intl";

import MarqueeElement from "@/common/components/elements/MarqueeElement";
import { STACKS } from "@/common/constants/stacks";
import SkillCard from "./SkillCard";

const SkillList = () => {
  const t = useTranslations("HomePage");

  const stacksInArray: Array<
    [string, { icon: React.JSX.Element; color: string }]
  > = Object.entries(STACKS)
    .filter(([, value]) => value.isActive)
    .map(([name, value]) => [
      name,
      { icon: value.icon, color: value.color },
    ]);

  const chunkSize = Math.ceil(stacksInArray.length / 3);
  const rows: Array<{
    direction: "left" | "right";
    speed: number;
    items: typeof stacksInArray;
  }> = [
    {
      direction: "right",
      speed: 26,
      items: stacksInArray.slice(0, chunkSize),
    },
    {
      direction: "left",
      speed: 24,
      items: stacksInArray.slice(chunkSize, chunkSize * 2),
    },
    {
      direction: "right",
      speed: 28,
      items: stacksInArray.slice(chunkSize * 2),
    },
  ];

  return (
    <section className="w-full space-y-6 overflow-hidden">
      {/* Centered Clean Heading & Subtitle */}
      <div className="flex flex-col items-center space-y-1.5 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
          {t("skills.title")}
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {t("skills.sub_title")}
        </p>
        <span className="mt-1 h-1 w-10 rounded-full bg-primary" />
      </div>

      <div className="flex w-full flex-col gap-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {rows.map((row, rowIndex) => (
          <MarqueeElement
            key={rowIndex}
            direction={row.direction}
            speed={row.speed}
          >
            {row.items.map(([name, { icon, color }]) => (
              <SkillCard key={name} name={name} icon={icon} color={color} />
            ))}
          </MarqueeElement>
        ))}
      </div>
    </section>
  );
};

export default SkillList;
