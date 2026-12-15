"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "next-intl";

const QUOTES_ID = [
  "Klik aku untuk tanya soal Arifin! 💬",
  "Aku Batman-nya Arifin! 🦇",
  "Tanya proyek & skill di sini ⚡",
  "Salam dari Palembang! 🇮🇩",
];

const QUOTES_EN = [
  "Click me to ask about Arifin! 💬",
  "Arifin's Bat-Guide! 🦇",
  "Ask about projects & skills ⚡",
  "Click me to chat! ✨",
];

interface BatmanMascotProps {
  isChatOpen?: boolean;
  onToggleChat?: () => void;
}

const BatmanMascot: React.FC<BatmanMascotProps> = ({
  isChatOpen = false,
  onToggleChat,
}) => {
  const locale = useLocale();
  const quotes = locale === "id" ? QUOTES_ID : QUOTES_EN;

  const [isBlinking, setIsBlinking] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [flipCount, setFlipCount] = useState(0);

  // Natural periodic eye blinking
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      const timeout = setTimeout(() => setIsBlinking(false), 160);
      return () => clearTimeout(timeout);
    }, 3600);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setFlipCount((c) => c + 1);
    setQuoteIdx((prev) => (prev + 1) % quotes.length);
    if (onToggleChat) {
      onToggleChat();
      setShowBubble(false);
    } else {
      setShowBubble(true);
    }
  };

  return (
    <div className="fixed bottom-8 left-6 z-30 hidden w-[160px] flex-col items-center xl:flex">
      {/* Cute Speech Bubble (hidden while chat dialog is open) */}
      <AnimatePresence mode="wait">
        {showBubble && !isChatOpen && (
          <motion.div
            key={quoteIdx}
            initial={{ opacity: 0, y: 8, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className="pointer-events-none absolute bottom-full left-1/2 mb-3 w-max max-w-[200px] -translate-x-1/2 rounded-2xl border border-neutral-300/80 bg-light/95 px-3.5 py-2 text-center text-xs font-semibold text-neutral-900 shadow-lg backdrop-blur-md dark:border-neutral-700 dark:bg-neutral-900/95 dark:text-neutral-100"
          >
            {quotes[quoteIdx]}
            <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-neutral-300/80 bg-light/95 dark:border-neutral-700 dark:bg-neutral-900/95" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Hovering Chibi Batman Mascot */}
      <motion.button
        type="button"
        aria-label={isChatOpen ? "Tutup Arifin AI" : "Buka Arifin AI"}
        onClick={handleClick}
        onMouseEnter={() => {
          if (!isChatOpen) setShowBubble(true);
        }}
        onMouseLeave={() => setShowBubble(false)}
        animate={{
          y: [0, -9, 0],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="group relative flex flex-col items-center focus:outline-none"
      >
        <span className="absolute right-1 top-1 z-10 flex items-center gap-1 rounded-full border border-neutral-900 bg-primary px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-neutral-950 shadow-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
          AI
        </span>
        <motion.div
          key={flipCount}
          initial={flipCount > 0 ? { rotate: -360, scale: 0.85 } : false}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <svg
            width="148"
            height="168"
            viewBox="0 0 92 104"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)]"
          >
            {/* Animated Fluttering Cape */}
            <motion.path
              d="M20 48 C10 62, 8 82, 16 94 L28 86 L38 94 L46 86 L54 94 L64 86 L76 94 C84 82, 82 62, 72 48 Z"
              fill="#0b0f19"
              stroke="#1e293b"
              strokeWidth="1.5"
              animate={{
                d: [
                  "M20 48 C10 62, 8 82, 16 94 L28 86 L38 94 L46 86 L54 94 L64 86 L76 94 C84 82, 82 62, 72 48 Z",
                  "M20 48 C6 64, 5 80, 12 92 L26 85 L37 93 L46 85 L55 93 L66 85 L80 92 C87 80, 86 64, 72 48 Z",
                  "M20 48 C10 62, 8 82, 16 94 L28 86 L38 94 L46 86 L54 94 L64 86 L76 94 C84 82, 82 62, 72 48 Z",
                ],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Boots / Legs */}
            <rect x="33" y="78" width="10" height="14" rx="4" fill="#111827" />
            <rect x="49" y="78" width="10" height="14" rx="4" fill="#111827" />

            {/* Suit Body */}
            <rect
              x="29"
              y="50"
              width="34"
              height="32"
              rx="10"
              fill="#1f2937"
              stroke="#374151"
              strokeWidth="1.5"
            />

            {/* Iconic Yellow Bat Chest Oval & Emblem */}
            <ellipse
              cx="46"
              cy="61"
              rx="9"
              ry="5.2"
              fill="var(--theme-accent, #fbe400)"
            />
            <path
              d="M39 61 C41 59, 43 59, 44.5 60.5 L45.3 58.6 L46 59.8 L46.7 58.6 L47.5 60.5 C49 59, 51 59, 53 61 C51 61.5, 49.5 62.5, 48.5 64 C47.3 62.6, 46.7 63, 46 64.5 C45.3 63, 44.7 62.6, 43.5 64 C42.5 62.5, 41 61.5, 39 61 Z"
              fill="#0b0f19"
            />

            {/* Utility Belt */}
            <rect
              x="29"
              y="72"
              width="34"
              height="5"
              rx="2"
              fill="var(--theme-accent, #fbe400)"
            />
            <rect x="42" y="71" width="8" height="7" rx="1.5" fill="#ca8a04" />

            {/* Little Arms (waving subtly) */}
            <motion.rect
              x="21"
              y="53"
              width="8"
              height="18"
              rx="4"
              fill="#111827"
              animate={{ rotate: [6, 16, 6] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: "25px", originY: "55px" }}
            />
            <motion.rect
              x="63"
              y="53"
              width="8"
              height="18"
              rx="4"
              fill="#111827"
              animate={{ rotate: [-6, -16, -6] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: "67px", originY: "55px" }}
            />

            {/* Pointy Bat Ears */}
            <path d="M26 24 L24 6 L37 18 Z" fill="#0f172a" />
            <path d="M66 24 L68 6 L55 18 Z" fill="#0f172a" />

            {/* Chibi Cowl Head */}
            <rect
              x="23"
              y="15"
              width="46"
              height="38"
              rx="16"
              fill="#0f172a"
              stroke="#1e293b"
              strokeWidth="1.5"
            />

            {/* Lower Face Jaw Cutout */}
            <path
              d="M31 39 Q46 43 61 39 L59 48 Q46 53 33 48 Z"
              fill="#f3d2b3"
            />

            {/* Stoic Cute Smirk */}
            <path
              d="M41 45 Q46 47 51 45"
              stroke="#451a03"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Glowing White Eyes (with blink) */}
            {isBlinking ? (
              <>
                <line
                  x1="31"
                  y1="32"
                  x2="40"
                  y2="33"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="61"
                  y1="32"
                  x2="52"
                  y2="33"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <path
                  d="M30 29 L41 32 L32 35 Z"
                  fill="#ffffff"
                  className="drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
                />
                <path
                  d="M62 29 L51 32 L60 35 Z"
                  fill="#ffffff"
                  className="drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
                />
              </>
            )}
          </svg>
        </motion.div>

        {/* Soft Hovering Ground Shadow */}
        <motion.div
          animate={{ scaleX: [1, 0.78, 1], opacity: [0.45, 0.25, 0.45] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="mt-1.5 h-3.5 w-24 rounded-full bg-black/50 blur-[4px] dark:bg-primary/25"
        />
      </motion.button>
    </div>
  );
};

export default BatmanMascot;
