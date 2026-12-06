"use client";

import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { IoColorPaletteOutline as PaletteIcon } from "react-icons/io5";

import { THEMES, useTheme } from "@/common/stores/theme";

interface ThemePalettePickerProps {
  compact?: boolean;
  align?: "left" | "right";
}

const ThemePalettePicker: React.FC<ThemePalettePickerProps> = ({
  compact = false,
  align = "right",
}) => {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [open]);

  const currentMeta = THEMES.find((t) => t.id === theme) || THEMES[0];

  if (compact) {
    return (
      <div ref={containerRef} className="relative flex items-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Choose theme"
          title={`Tema: ${currentMeta.name}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-neutral-100 text-neutral-800 transition-transform duration-200 hover:scale-105 active:scale-95 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
        >
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 shadow-sm"
            style={{ backgroundColor: currentMeta.accent }}
          >
            <PaletteIcon size={14} className="text-neutral-950" />
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              className={clsx(
                "absolute top-12 z-50 flex items-center gap-2 rounded-2xl border border-neutral-300/80 bg-light/95 p-2.5 shadow-xl backdrop-blur-xl dark:border-neutral-700/80 dark:bg-neutral-900/95",
                align === "right" ? "right-0" : "left-0",
              )}
            >
              {THEMES.map((item) => {
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.name}
                    aria-label={`Tema ${item.name}`}
                    onClick={() => {
                      setTheme(item.id);
                      setOpen(false);
                    }}
                    className={clsx(
                      "relative flex h-7 w-7 items-center justify-center rounded-full border transition-transform duration-150 hover:scale-115 active:scale-90",
                      active
                        ? "scale-110 border-primary ring-2 ring-primary/50"
                        : "border-neutral-400/60 dark:border-neutral-600",
                    )}
                    style={{ backgroundColor: item.swatch }}
                  >
                    {active && (
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            item.id === "light" ? "#171717" : item.accent,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        <span>Theme</span>
        <span className="text-neutral-700 dark:text-neutral-200">
          {currentMeta.name}
        </span>
      </div>
      <div className="grid grid-cols-6 gap-1.5 rounded-xl border border-neutral-200/80 bg-neutral-100/70 p-1.5 dark:border-neutral-800 dark:bg-neutral-950/50">
        {THEMES.map((item) => {
          const active = theme === item.id;
          return (
            <button
              key={item.id}
              type="button"
              title={item.name}
              aria-label={`Tema ${item.name}`}
              onClick={() => setTheme(item.id)}
              className={clsx(
                "relative flex h-7 w-full items-center justify-center rounded-lg border transition-all duration-150 hover:scale-110 active:scale-95",
                active
                  ? "border-primary ring-2 ring-primary/50"
                  : "border-neutral-400/50 dark:border-neutral-700",
              )}
              style={{ backgroundColor: item.swatch }}
            >
              {active && (
                <motion.span
                  layoutId="active-theme-dot"
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor:
                      item.id === "light" ? "#171717" : item.accent,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemePalettePicker;
