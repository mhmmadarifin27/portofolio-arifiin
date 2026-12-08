"use client";

import React, { useState } from "react";
import clsx from "clsx";
import Image from "next/image";
import { motion } from "framer-motion";

interface FlipAvatarProps {
  size: number;
  roundedClass?: string;
  className?: string;
  showStatusDot?: boolean;
}

const FlipAvatar: React.FC<FlipAvatarProps> = ({
  size,
  roundedClass = "rounded-full",
  className = "",
  showStatusDot = false,
}) => {
  const [isBatman, setIsBatman] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsBatman((prev) => !prev)}
      aria-label={
        isBatman ? "Kembali ke foto Muhammad Arifin" : "Ubah ke mode Batman"
      }
      title={isBatman ? "Klik untuk kembali" : "Klik untuk Batman Pixel 🦇"}
      className={clsx(
        "group relative block shrink-0 focus:outline-none [perspective:600px]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <motion.div
        animate={{ rotateY: isBatman ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        {/* Front Face: Real Photo */}
        <div
          className={clsx(
            "absolute inset-0 overflow-hidden border-2 border-primary/70 shadow-md [backface-visibility:hidden]",
            roundedClass,
          )}
        >
          <Image
            src="/images/arifin.jpg"
            alt="Muhammad Arifin"
            fill
            unoptimized
            sizes={`${size}px`}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Back Face: Pixel-Art Batman */}
        <div
          className={clsx(
            "absolute inset-0 overflow-hidden border-2 border-primary bg-[#090d16] shadow-[0_0_18px_rgba(251,228,0,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)]",
            roundedClass,
          )}
        >
          <Image
            src="/images/batman-pixel.svg"
            alt="Batman Pixel Avatar"
            fill
            unoptimized
            sizes={`${size}px`}
            className="object-cover"
            style={{ imageRendering: "pixelated" }}
          />
        </div>
      </motion.div>

      {/* Optional Online Status Dot */}
      {showStatusDot && (
        <span
          title="Available for work"
          className="pointer-events-none absolute bottom-0 right-0 z-20 flex h-3 w-3"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-light bg-emerald-500 dark:border-neutral-900" />
        </span>
      )}
    </button>
  );
};

export default FlipAvatar;
