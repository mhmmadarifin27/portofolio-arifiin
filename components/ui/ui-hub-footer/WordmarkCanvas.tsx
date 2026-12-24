"use client";

import React, { useEffect, useRef } from "react";
import {
  buildWordmarkScene,
  renderWordmarkFrame,
  STRAY,
  type WordmarkPtr,
  type WordmarkScene,
  type WordmarkSpark,
} from "./wordmarkEngine";

interface WordmarkProps {
  text?: string;
  beamRgb?: [number, number, number];
  isLight?: boolean;
  themeKey?: string;
}

export function Wordmark({
  text = "THANK YOU",
  beamRgb = [251, 228, 0],
  isLight = false,
  themeKey = "dark",
}: WordmarkProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const beamRef = useRef<[number, number, number]>(beamRgb);

  useEffect(() => {
    beamRef.current = beamRgb;
  }, [beamRgb]);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const x = c.getContext("2d");
    if (!x) return;
    const footer = c.closest(".vfoot");

    let scene: WordmarkScene | null = null;
    let sparks: WordmarkSpark[] = [];
    const ptr: WordmarkPtr = {
      x: -9999, y: -9999, sx: -9999, sy: -9999, on: false, h: 0, lx: 0, ly: 0,
    };

    let introTriggered = false;
    let introStart: number | null = null;
    let raf = 0;
    let running = false;
    let disposed = false;

    const rebuild = () => {
      scene = buildWordmarkScene(c, x, text, isLight);
      sparks = [];
    };

    const frame = (t: number) => {
      raf = 0;
      if (disposed) return;
      if (!scene) {
        rebuild();
        if (!scene) {
          if (running) raf = requestAnimationFrame(frame);
          return;
        }
      }
      if (introTriggered && introStart === null) introStart = t;
      renderWordmarkFrame(
        x,
        scene,
        ptr,
        sparks,
        beamRef.current,
        t,
        introStart,
        isLight,
      );
      if (running) raf = requestAnimationFrame(frame);
    };

    const play = () => {
      if (disposed) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      const inside = px >= 0 && py >= -r.height * 0.15 && px <= r.width && py <= r.height;
      if (inside && !ptr.on) { ptr.sx = px; ptr.sy = py; }
      ptr.on = inside; ptr.x = px; ptr.y = py;
      if (inside && scene) {
        const sp = Math.hypot(px - ptr.lx, py - ptr.ly);
        if (sp > 3 && sparks.length < 60 && Math.random() < 0.6) {
          const ang = Math.random() * Math.PI * 2;
          const dist = Math.random() * scene.W * 0.06;
          sparks.push({
            x: px + Math.cos(ang) * dist,
            y: py + Math.sin(ang) * dist,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,
            g: STRAY[(Math.random() * STRAY.length) | 0],
            life: 1,
          });
        }
      }
      ptr.lx = px; ptr.ly = py;
    };

    const leave = () => { ptr.on = false; };
    const startIntro = () => {
      if (introTriggered) return;
      introTriggered = true;
      footer?.classList.add("in");
    };

    if (footer) footer.classList.add("intro");

    let io: IntersectionObserver | null = null;
    let ro: ResizeObserver | null = null;
    let to: ReturnType<typeof setTimeout> | undefined;

    const onResize = () => {
      clearTimeout(to);
      to = setTimeout(() => {
        rebuild();
        if (running && !raf) play();
      }, 100);
    };

    rebuild();
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);

    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            startIntro();
            play();
          } else {
            pause();
            introTriggered = false;
            introStart = null;
            footer?.classList.remove("in");
          }
        },
        { threshold: 0.15 },
      );
      io.observe(c);
    } else {
      startIntro();
      play();
    }

    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(() => {
        const r = c.getBoundingClientRect();
        if (!scene || Math.round(r.width) !== scene.W || Math.round(r.height) !== scene.H) {
          rebuild();
          if (running && !raf) play();
        }
      });
      ro.observe(c);
    }

    window.addEventListener("resize", onResize);
    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        rebuild();
        if (running && !raf) play();
      });
    }

    return () => {
      disposed = true;
      pause();
      io?.disconnect();
      ro?.disconnect();
      clearTimeout(to);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      footer?.classList.remove("intro", "in");
    };
  }, [text, isLight, themeKey]);

  return (
    <canvas
      ref={ref}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        display: "block", zIndex: 1,
      }}
    />
  );
}
