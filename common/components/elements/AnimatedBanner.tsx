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
  const themeRef = useRef<ThemeId>(theme);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    if (mediaSrc) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const pixelScale = 3;
    let vw = 0;
    let vh = 0;
    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (vw <= 0 || vh <= 0) return;
      ctx.imageSmoothingEnabled = false;
      const t = prefersReducedMotion ? 0 : (now - startTime) / 1000;
      const drawer = SCENE_DRAWERS[themeRef.current] ?? SCENE_DRAWERS.dark;
      drawer({ ctx, vw, vh, t, prefersReducedMotion });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const nextVw = Math.max(64, Math.ceil(Math.floor(rect.width) / pixelScale));
      const nextVh = Math.max(32, Math.ceil(Math.floor(rect.height) / pixelScale));
      if (canvas.width !== nextVw || canvas.height !== nextVh) {
        vw = nextVw;
        vh = nextVh;
        canvas.width = vw;
        canvas.height = vh;
        ctx.imageSmoothingEnabled = false;
      }
      // Immediately repaint after any resize so reduced-motion devices never get a cleared blank canvas
      renderFrame(performance.now());
    };

    redrawRef.current = () => renderFrame(performance.now());

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const draw = (now: number) => {
      renderFrame(now);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      redrawRef.current = null;
    };
  }, [mediaSrc]);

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
