"use client";

import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import {
  HiOutlineVolumeUp as VolumeOnIcon,
  HiOutlineVolumeOff as VolumeOffIcon,
} from "react-icons/hi";
import { useSound } from "@/common/stores/sound";

interface SoundToggleProps {
  compact?: boolean;
}

const SoundToggle: React.FC<SoundToggleProps> = ({ compact = false }) => {
  const { isBgmPlaying, toggleBgm } = useSound();

  if (compact) {
    return (
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={toggleBgm}
        aria-label={isBgmPlaying ? "Matikan musik" : "Putar musik"}
        title={isBgmPlaying ? "Musik: ON" : "Musik: OFF"}
        className={clsx(
          "flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200",
          isBgmPlaying
            ? "border-primary/60 bg-primary/15 text-neutral-900 dark:text-primary"
            : "border-neutral-300 bg-neutral-100 text-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400",
        )}
      >
        {isBgmPlaying ? (
          <VolumeOnIcon size={18} />
        ) : (
          <VolumeOffIcon size={18} />
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.94 }}
      onClick={toggleBgm}
      aria-label={isBgmPlaying ? "Matikan musik" : "Putar musik"}
      title={isBgmPlaying ? "Musik: ON" : "Musik: OFF"}
      className={clsx(
        "flex items-center gap-1.5 rounded-full border-[1.5px] px-3 py-1.5 text-xs font-medium transition-all duration-200",
        isBgmPlaying
          ? "border-primary/60 bg-primary/15 text-neutral-900 dark:text-primary"
          : "border-neutral-300 bg-neutral-100 text-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400",
      )}
    >
      {isBgmPlaying ? <VolumeOnIcon size={15} /> : <VolumeOffIcon size={15} />}
      <span>{isBgmPlaying ? "ON" : "OFF"}</span>
    </motion.button>
  );
};

export default SoundToggle;
