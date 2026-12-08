"use client";

import React from "react";
import { ThemeId } from "@/common/stores/theme";

interface CursorArtworkProps {
  theme: ThemeId;
  isHovering: boolean;
  isClicking: boolean;
}

const CursorArtwork: React.FC<CursorArtworkProps> = ({
  theme,
  isHovering,
  isClicking,
}) => {
  switch (theme) {
    case "dark":
      return (
        <svg
          width="30"
          height="18"
          viewBox="0 0 36 20"
          fill="none"
          className={`-ml-[15px] -mt-[9px] drop-shadow-[0_0_8px_rgba(251,228,0,0.85)] transition-transform duration-150 ${
            isClicking
              ? "rotate-180 scale-90"
              : isHovering
                ? "-rotate-12 scale-125"
                : "-rotate-6 scale-100"
          }`}
        >
          <path
            d="M1 8C5 4 10 3 14 7L16 2L18 5L20 2L22 7C26 3 31 4 35 8C30 9 27 12 25 16C22 13 20 14 18 18C16 14 14 13 11 16C9 12 6 9 1 8Z"
            fill="#fbe400"
            stroke="#121212"
            strokeWidth="1.2"
          />
        </svg>
      );

    case "light":
      return (
        <div className="relative flex items-center justify-center">
          <span
            className={`absolute rounded-full border-2 border-neutral-900 transition-all duration-150 ${
              isClicking
                ? "h-5 w-5 border-amber-600"
                : isHovering
                  ? "h-9 w-9 border-amber-600 bg-amber-500/10"
                  : "h-7 w-7"
            }`}
          />
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-900" />
        </div>
      );

    case "green":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          className={`-ml-[14px] -mt-[14px] drop-shadow-[0_0_8px_rgba(16,185,129,0.9)] transition-transform duration-150 ${
            isClicking
              ? "rotate-90 scale-90"
              : isHovering
                ? "rotate-45 scale-125"
                : "scale-100"
          }`}
        >
          <circle cx="14" cy="14" r="8" stroke="#10b981" strokeWidth="1.5" />
          <path
            d="M14 2V7M14 21V26M2 14H7M21 14H26"
            stroke="#6ee7b7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="14" cy="14" r="2" fill="#10b981" />
        </svg>
      );

    case "blue":
      return (
        <svg
          width="28"
          height="24"
          viewBox="0 0 32 28"
          fill="none"
          className={`-ml-[14px] -mt-[12px] drop-shadow-[0_0_8px_rgba(56,189,248,0.9)] transition-transform duration-150 ${
            isClicking
              ? "scale-90"
              : isHovering
                ? "-rotate-6 scale-125"
                : "scale-100"
          }`}
        >
          {/* Classic Superman Diamond Shield */}
          <path
            d="M7 2H25L30 9L16 26L2 9L7 2Z"
            fill="#facc15"
            stroke="#dc2626"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Iconic S Emblem */}
          <path
            d="M21.5 7.5C19.5 6.2 13.5 6 11.5 8.2C9.8 10.1 12.2 12 16 12.8C19.8 13.6 22 15.2 20.2 17.6C18.4 19.8 12.5 19.6 10.5 18"
            stroke="#dc2626"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "brown":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className={`-ml-[12px] -mt-[12px] drop-shadow-[0_0_8px_rgba(245,158,11,0.8)] transition-transform duration-150 ${
            isClicking
              ? "rotate-45 scale-75"
              : isHovering
                ? "rotate-12 scale-125"
                : "scale-100"
          }`}
        >
          <path
            d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"
            fill="#f59e0b"
            stroke="#fef3c7"
            strokeWidth="1"
          />
        </svg>
      );

    case "pink":
      return (
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          className={`-ml-[13px] -mt-[13px] drop-shadow-[0_0_10px_rgba(244,114,182,0.9)] transition-transform duration-150 ${
            isClicking
              ? "rotate-90 scale-90"
              : isHovering
                ? "rotate-45 scale-125"
                : "scale-100"
          }`}
        >
          <path
            d="M13 3C15.5 7 19 8.5 23 13C19 15.5 17.5 19 13 23C10.5 19 7 17.5 3 13C7 10.5 8.5 7 13 3Z"
            fill="#f472b6"
            stroke="#fdf2f8"
            strokeWidth="1.2"
          />
          <circle cx="13" cy="13" r="2.2" fill="#fdf2f8" />
        </svg>
      );

    case "yellow":
      return (
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          className={`-ml-[13px] -mt-[13px] drop-shadow-[0_0_10px_rgba(253,224,71,0.9)] transition-transform duration-150 ${
            isClicking
              ? "-rotate-12 scale-90"
              : isHovering
                ? "rotate-12 scale-125"
                : "scale-100"
          }`}
        >
          <path
            d="M10 3H16M11 3V9L5.5 19.5C4.8 20.8 5.7 22.5 7.2 22.5H18.8C20.3 22.5 21.2 20.8 20.5 19.5L15 9V3"
            stroke="#fde047"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 17H18.5L19.6 19.6C20 20.4 19.4 21.5 18.4 21.5H7.6C6.6 21.5 6 20.4 6.4 19.6L7.5 17Z"
            fill="#38bdf8"
          />
        </svg>
      );

    case "red":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          className={`-ml-[14px] -mt-[14px] drop-shadow-[0_0_10px_rgba(239,68,68,0.95)] transition-transform duration-150 ${
            isClicking
              ? "rotate-12 scale-75"
              : isHovering
                ? "-rotate-12 scale-125"
                : "scale-100"
          }`}
        >
          <circle
            cx="14"
            cy="11"
            r="2.8"
            fill="#ef4444"
            stroke="#ffffff"
            strokeWidth="1"
          />
          <ellipse
            cx="14"
            cy="17.5"
            rx="3.4"
            ry="4.5"
            fill="#ef4444"
            stroke="#ffffff"
            strokeWidth="1"
          />
          <path
            d="M11.5 11L6 6M16.5 11L22 6M11 13L4 12M17 13L24 12M11 15.5L5 18M17 15.5L23 18M11.5 18.5L7 24M16.5 18.5L21 24"
            stroke="#ef4444"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

export default CursorArtwork;
