"use client";

import React, { useEffect, useRef } from "react";
import NextImage from "next/image";
import { ThemeId, useTheme } from "@/common/stores/theme";
import { BannerSceneContext } from "./banner/types";
import { drawGothamBatman, drawMarioBros } from "./banner/scenes/gothamMario";
import { drawDoctorDoom, drawSpaceEarth } from "./banner/scenes/doomSpace";
import {
  drawSamuraiSakura,
  drawWildWestCowboy,
} from "./banner/scenes/westSamurai";
import {
  drawBreakingBad,
  drawSpiderMan,
} from "./banner/scenes/breakingSpider";

interface AnimatedBannerProps {
  /**
   * Optional custom animated media path inside /public (e.g. "/images/banner.mp4" or "/images/banner.gif").
   * When omitted, renders 8 distinct handcrafted animated pixel-art scenes matching each theme.
   */
  mediaSrc?: string;
  className?: string;
}

const SCENE_DRAWERS: Record<ThemeId, (scene: BannerSceneContext) => void> = {
  dark: drawGothamBatman,
  light: drawMarioBros,
  green: drawDoctorDoom,
  blue: drawSpaceEarth,
  brown: drawWildWestCowboy,
  pink: drawSamuraiSakura,
  yellow: drawBreakingBad,
  red: drawSpiderMan,
};

const AnimatedBanner: React.FC<AnimatedBannerProps> = ({
  mediaSrc,
  className = "h-44 w-full",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (mediaSrc) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pixelScale = 3;
    let vw = 0;
    let vh = 0;
    let lastCssW = 0;
    let lastCssH = 0;
    let rafId = 0;
    let disposed = false;
    const startTime = performance.now();
    const drawer = SCENE_DRAWERS[theme] ?? SCENE_DRAWERS.dark;

    const ensureSize = (): boolean => {
      const rect = canvas.getBoundingClientRect();
      const cssW = Math.floor(rect.width || canvas.clientWidth);
      const cssH = Math.floor(rect.height || canvas.clientHeight);
      if (cssW < 2 || cssH < 2) {
        vw = 0;
        vh = 0;
        return false;
      }

      const nextVw = Math.max(64, Math.ceil(cssW / pixelScale));
      const nextVh = Math.max(32, Math.ceil(cssH / pixelScale));

      // Always sync logical dimensions even if the DOM canvas retained its width/height
      // from a previous mount (React StrictMode, HMR, or bfcache restore).
      vw = nextVw;
      vh = nextVh;

      if (
        cssW !== lastCssW ||
        cssH !== lastCssH ||
        canvas.width !== vw ||
        canvas.height !== vh
      ) {
        lastCssW = cssW;
        lastCssH = cssH;
        if (canvas.width !== vw) canvas.width = vw;
        if (canvas.height !== vh) canvas.height = vh;
        ctx.imageSmoothingEnabled = false;
      }
      return true;
    };

    const renderFrame = (now: number) => {
      if (!ensureSize()) return;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      const t = Math.max(0, (now - startTime) / 1000);
      try {
        drawer({ ctx, vw, vh, t, prefersReducedMotion: false });
      } finally {
        ctx.restore();
      }
    };

    const draw = (now: number) => {
      rafId = 0;
      if (disposed) return;
      try {
        renderFrame(now);
      } finally {
        if (!disposed) {
          rafId = requestAnimationFrame(draw);
        }
      }
    };

    const wake = () => {
      if (disposed) return;
      renderFrame(performance.now());
      if (!rafId) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const resizeObserver =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(() => wake())
        : null;
    resizeObserver?.observe(canvas);

    window.addEventListener("resize", wake, { passive: true });
    window.addEventListener("pageshow", wake);
    document.addEventListener("visibilitychange", wake);

    wake();

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", wake);
      window.removeEventListener("pageshow", wake);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [mediaSrc, theme]);

  if (mediaSrc) {
    const isVideo = /\.(mp4|webm|ogg)$/i.test(mediaSrc);
    return (
      <div className={`relative overflow-hidden bg-[#06080f] ${className}`}>
        {isVideo ? (
          <video
            src={mediaSrc}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <NextImage
            src={mediaSrc}
            alt="Animated cover banner"
            fill
            unoptimized
            className="object-cover"
          />
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
        style={{ imageRendering: "pixelated" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/30 to-transparent"
      />
    </div>
  );
};

export default AnimatedBanner;
