"use client";

import React, { useEffect, useRef, useState } from "react";
import { ThemeId, useTheme } from "@/common/stores/theme";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  shape: "dot" | "square" | "petal" | "ring";
  rot: number;
  vrot: number;
}

const CURSOR_COLORS: Record<ThemeId, { primary: string; secondary: string }> = {
  dark: { primary: "#fbe400", secondary: "#ffffff" },
  light: { primary: "#171717", secondary: "#d97706" },
  green: { primary: "#10b981", secondary: "#6ee7b7" },
  blue: { primary: "#38bdf8", secondary: "#93c5fd" },
  brown: { primary: "#f59e0b", secondary: "#fcd34d" },
  pink: { primary: "#f472b6", secondary: "#fbcfe8" },
  yellow: { primary: "#fde047", secondary: "#38bdf8" },
  red: { primary: "#ef4444", secondary: "#ffffff" },
};

const CustomCursor: React.FC = () => {
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const smoothRef = useRef({ x: -100, y: -100 });
  const particlesRef = useRef<Particle[]>([]);
  const themeRef = useRef<ThemeId>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const checkEnabled = () => {
      const isDesktopWidth = window.innerWidth >= 1024;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const shouldEnable = isDesktopWidth && !prefersReducedMotion;

      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.body.classList.add("custom-cursor-enabled");
      } else {
        document.body.classList.remove("custom-cursor-enabled");
        setIsVisible(false);
      }
      return shouldEnable;
    };

    const initialEnabled = checkEnabled();
    window.addEventListener("resize", checkEnabled, { passive: true });
    if (!initialEnabled) {
      return () => {
        window.removeEventListener("resize", checkEnabled);
      };
    }

    const spawnTrail = (x: number, y: number, burst = false) => {
      const current = themeRef.current;
      const palette = CURSOR_COLORS[current];
      const count = burst ? (current === "blue" || current === "light" ? 1 : 10) : 1;

      for (let i = 0; i < count; i++) {
        if (burst && (current === "blue" || current === "light")) {
          particlesRef.current.push({
            x,
            y,
            vx: 0,
            vy: 0,
            life: 1,
            maxLife: 1,
            size: 6,
            color: palette.primary,
            shape: "ring",
            rot: 0,
            vrot: 0,
          });
          continue;
        }

        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 1.4 + Math.random() * 2.8 : 0.3 + Math.random() * 0.8;
        const shape: Particle["shape"] =
          current === "green"
            ? "square"
            : current === "pink"
              ? "petal"
              : "dot";

        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy:
            current === "brown"
              ? -Math.abs(Math.sin(angle) * speed) - 0.4
              : current === "pink"
                ? Math.abs(Math.sin(angle) * speed) + 0.5
                : Math.sin(angle) * speed,
          life: 1,
          maxLife: 1,
          size: current === "pink" ? 4 + Math.random() * 3 : 2 + Math.random() * 2.5,
          color: Math.random() > 0.35 ? palette.primary : palette.secondary,
          shape,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.16,
        });
      }

      if (particlesRef.current.length > 75) {
        particlesRef.current.splice(0, particlesRef.current.length - 75);
      }
    };

    let lastSpawn = 0;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, textarea, select, [role='button']"),
      );
      setIsHovering(interactive);

      const now = performance.now();
      if (now - lastSpawn > 32) {
        spawnTrail(e.clientX, e.clientY, false);
        lastSpawn = now;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      spawnTrail(e.clientX, e.clientY, true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    let rafId = 0;

    const animate = () => {
      smoothRef.current.x += (posRef.current.x - smoothRef.current.x) * 0.32;
      smoothRef.current.y += (posRef.current.y - smoothRef.current.y) * 0.32;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${smoothRef.current.x}px, ${smoothRef.current.y}px, 0)`;
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          if (
            canvas.width !== window.innerWidth ||
            canvas.height !== window.innerHeight
          ) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
          }

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          for (let i = particlesRef.current.length - 1; i >= 0; i--) {
            const p = particlesRef.current[i];
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vrot;
            p.life -= p.shape === "ring" ? 0.045 : 0.032;

            if (p.life <= 0) {
              particlesRef.current.splice(i, 1);
              continue;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life * 0.85);

            if (p.shape === "ring") {
              p.size += 2.2;
              ctx.strokeStyle = p.color;
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.stroke();
            } else if (p.shape === "square") {
              ctx.fillStyle = p.color;
              ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
            } else if (p.shape === "petal") {
              ctx.translate(p.x, p.y);
              ctx.rotate(p.rot);
              ctx.fillStyle = p.color;
              ctx.beginPath();
              ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.fillStyle = p.color;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", checkEnabled);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  const renderCursorShape = () => {
    switch (theme) {
      case "dark":
        // Batman Batarang SVG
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
        // Minimalist Magnetic Ring + Dot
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
        // Cyber Crosshair Reticle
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
        // Stark Energy Orb / Target
        return (
          <div className="relative flex items-center justify-center">
            <span
              className={`absolute rounded-full border border-sky-400/90 shadow-[0_0_12px_rgba(56,189,248,0.85)] transition-all duration-150 ${
                isClicking
                  ? "h-5 w-5 bg-sky-400/30"
                  : isHovering
                    ? "h-9 w-9 bg-sky-400/15"
                    : "h-6 w-6"
              }`}
            />
            <span className="h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_8px_#38bdf8]" />
          </div>
        );

      case "brown":
        // Warm Quill / Diamond Spark Pointer
        return (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={`-ml-[12px] -mt-[12px] drop-shadow-[0_0_8px_rgba(245,158,11,0.8)] transition-transform duration-150 ${
              isClicking
                ? "scale-75 rotate-45"
                : isHovering
                  ? "scale-125 rotate-12"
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
        // Sakura Blossom Petal + Sparkle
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
        // Breaking Bad Chemistry Flask / Crystal Pointer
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
        // Spider-Man Emblem Cursor
        return (
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className={`-ml-[14px] -mt-[14px] drop-shadow-[0_0_10px_rgba(239,68,68,0.95)] transition-transform duration-150 ${
              isClicking
                ? "scale-75 rotate-12"
                : isHovering
                  ? "scale-125 -rotate-12"
                  : "scale-100"
            }`}
          >
            {/* Spider Body */}
            <circle cx="14" cy="11" r="2.8" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
            <ellipse cx="14" cy="17.5" rx="3.4" ry="4.5" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
            {/* 8 Spider Legs */}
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

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9998] h-full w-full"
      />
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-150 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {renderCursorShape()}
      </div>
    </>
  );
};

export default CustomCursor;
