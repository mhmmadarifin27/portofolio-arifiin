"use client";

import { useEffect, useState } from "react";

export const SECTION_IDS = [
  "home",
  "about",
  "certificates",
  "projects",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection(isHomePage: boolean): [SectionId, (id: SectionId) => void] {
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    if (!isHomePage) return;

    let rafId = 0;

    const updateActive = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom of the page, activate the last section ("contact")
      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveSection("contact");
        return;
      }

      // If at the very top, activate "home"
      if (scrollY < 100) {
        setActiveSection("home");
        return;
      }

      const triggerLine = viewportHeight * 0.32;
      let current: SectionId = "home";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHomePage]);

  return [activeSection, setActiveSection];
}

export function scrollToSection(id: string) {
  const cleanId = id.replace(/^#/, "");
  if (cleanId === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(cleanId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
