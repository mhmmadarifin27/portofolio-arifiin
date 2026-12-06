"use client";

import { BiCodeAlt as SkillsIcon } from "react-icons/bi";
import { useTranslations } from "next-intl";

import SectionHeading from "@/common/components/elements/SectionHeading";
import SectionSubHeading from "@/common/components/elements/SectionSubHeading";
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
    <section className="w-full space-y-5 overflow-hidden">
      <div className="space-y-2">
        <SectionHeading title={t("skills.title")} icon={<SkillsIcon />} />
        <SectionSubHeading>
          <p>{t("skills.sub_title")}</p>
        </SectionSubHeading>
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
