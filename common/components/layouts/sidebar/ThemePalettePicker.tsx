"use client";

import React from "react";
import { motion } from "framer-motion";
import { IoColorPaletteOutline as PaletteIcon } from "react-icons/io5";

import { THEMES, useTheme } from "@/common/stores/theme";

interface ThemePalettePickerProps {
  compact?: boolean;
  align?: "left" | "right";
}

const ThemePalettePicker: React.FC<ThemePalettePickerProps> = ({
  compact = false,
}) => {
  const { theme, setTheme } = useTheme();

  const currentIndex = Math.max(
    0,
    THEMES.findIndex((t) => t.id === theme),
  );
  const currentMeta = THEMES[currentIndex] || THEMES[0];
  const nextMeta = THEMES[(currentIndex + 1) % THEMES.length];

  const handleCycleTheme = () => {
    setTheme(nextMeta.id);
  };

  if (compact) {
    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.88, rotate: 25 }}
        onClick={handleCycleTheme}
        aria-label={`Ganti tema (sekarang: ${currentMeta.name})`}
        title={`Tema: ${currentMeta.name} — Klik untuk ganti ke ${nextMeta.name}`}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-neutral-100 text-neutral-800 transition-colors duration-200 hover:border-primary dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
      >
        <motion.span
          key={currentMeta.id}
          initial={{ scale: 0.7, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 shadow-sm"
          style={{ backgroundColor: currentMeta.accent }}
        >
          <PaletteIcon size={14} className="text-neutral-950" />
        </motion.span>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={handleCycleTheme}
      aria-label={`Ganti tema (sekarang: ${currentMeta.name})`}
      title={`Klik untuk ganti ke ${nextMeta.name}`}
      className="flex w-full items-center justify-between gap-2 rounded-full border border-neutral-300/80 bg-neutral-100/80 px-3 py-1.5 text-xs font-semibold text-neutral-800 backdrop-blur-sm transition-all duration-200 hover:border-primary dark:border-neutral-700/80 dark:bg-neutral-950/60 dark:text-neutral-100"
    >
      <span className="flex items-center gap-2">
        <motion.span
          key={currentMeta.id}
          initial={{ scale: 0.7, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className="flex h-5 w-5 items-center justify-center rounded-full shadow-sm"
          style={{ backgroundColor: currentMeta.accent }}
        >
          <PaletteIcon size={12} className="text-neutral-950" />
        </motion.span>
        <span>Tema</span>
      </span>
      <span className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
        <span
          className="h-2.5 w-2.5 rounded-full border border-white/40"
          style={{ backgroundColor: currentMeta.swatch }}
        />
        {currentMeta.name}
      </span>
    </motion.button>
  );
};

export default ThemePalettePicker;
