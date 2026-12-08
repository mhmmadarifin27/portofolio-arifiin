"use client";

import React, { useEffect, useRef, useState } from "react";
import { ThemeId, useTheme } from "@/common/stores/theme";
import CursorArtwork from "./cursor/CursorArtwork";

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
      const count = burst
        ? current === "blue" || current === "light"
          ? 1
          : 10
        : 1;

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
        const speed = burst
          ? 1.4 + Math.random() * 2.8
          : 0.3 + Math.random() * 0.8;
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
          size:
            current === "pink"
              ? 4 + Math.random() * 3
              : 2 + Math.random() * 2.5,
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

    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);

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
        <CursorArtwork
          theme={theme}
          isHovering={isHovering}
          isClicking={isClicking}
        />
      </div>
    </>
  );
};

export default CustomCursor;
