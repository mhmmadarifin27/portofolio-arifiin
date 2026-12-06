"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/common/stores/theme";

interface FallingDotPatternProps {
  /** Dot color in dark mode (hex or rgb). Default: emerald green matching reference */
  darkColor?: string;
  /** Dot color in light mode (hex or rgb). */
  lightColor?: string;
  /** Size of each dot in CSS pixels */
  dotSize?: number;
  /** Spacing between dots in CSS pixels */
  gap?: number;
  /** Downward animation speed */
  speed?: number;
  /** Overall opacity multiplier */
  opacity?: number;
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [16, 185, 129];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

const FallingDotPattern: React.FC<FallingDotPatternProps> = ({
  darkColor = "#10b981",
  lightColor = "#059669",
  dotSize = 2.5,
  gap = 14,
  speed = 1.35,
  opacity = 0.65,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const isDark = resolvedTheme !== "light";
    const [r, g, b] = hexToRgb(isDark ? darkColor : lightColor);
    const maxAlpha = isDark ? opacity : opacity * 0.45;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = prefersReducedMotion
        ? 0
        : ((now - startTime) / 1000) * speed;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;

      for (let row = 0; row < rows; row++) {
        const y = row * gap;

        for (let col = 0; col < cols; col++) {
          const x = col * gap;

          // Undulating chevron/sinusoidal wave flowing downward
          const horizontalBend = Math.sin(x * 0.022) * 2.1;
          const fallingWave =
            Math.sin(y * 0.028 - elapsed * 1.45 + horizontalBend) * 0.5 + 0.5;

          // Secondary subtle downward ripple for organic depth
          const secondaryWave =
            Math.sin(y * 0.015 - elapsed * 0.85 - Math.cos(x * 0.018) * 1.4) *
              0.5 +
            0.5;

          // Vertical column shimmer matching LED matrix columns
          const columnMask = 0.25 + 0.75 * (Math.sin(x * 0.044) * 0.5 + 0.5);

          const combined =
            Math.pow(fallingWave, 2.3) * 0.72 +
            Math.pow(secondaryWave, 2.6) * 0.28;

          const alpha = combined * columnMask * maxAlpha;

          if (alpha < 0.035) continue;

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fillRect(x, y, dotSize, dotSize);
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    startTime = performance.now();
    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [resolvedTheme, darkColor, lightColor, dotSize, gap, speed, opacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 h-full w-full ${className}`}
    />
  );
};

export default FallingDotPattern;
