"use client";

import React, { useEffect, useRef } from "react";

interface AnimatedBannerProps {
  /**
   * Optional custom animated media path inside /public (e.g. "/images/batman.mp4" or "/images/batman.gif").
   * When omitted, renders the built-in animated pixel-art Batman Gotham Night & Bat-Signal banner.
   */
  mediaSrc?: string;
  className?: string;
}

// 15x7 iconic pixel Bat emblem for the Bat-Signal
const BAT_EMBLEM = [
  "001000101000100",
  "011101111101110",
  "111111111111111",
  "111111111111111",
  "011011111110110",
  "000001111100000",
  "000000010000000",
];

const AnimatedBanner: React.FC<AnimatedBannerProps> = ({
  mediaSrc,
  className = "h-44 w-full",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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

    interface Building {
      x: number;
      w: number;
      h: number;
      spire: boolean;
      windows: { rx: number; ry: number; lit: boolean; phase: number }[];
    }

    interface RainDrop {
      x: number;
      y: number;
      speed: number;
      len: number;
    }

    let buildings: Building[] = [];
    let rain: RainDrop[] = [];

    const initScene = (w: number, h: number) => {
      // Generate Gothic Gotham skyline
      buildings = [];
      let bx = 0;
      let idx = 0;
      while (bx < w) {
        const s1 = Math.sin(idx * 91.7 + 17.3) * 43758.5453;
        const s2 = Math.sin(idx * 173.1 + 41.9) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);

        const bw = 9 + Math.floor(r1 * 12);
        const bh = Math.floor(h * (0.22 + r2 * 0.34));
        const spire = idx % 3 === 1 && bw >= 11;

        const windows: Building["windows"] = [];
        for (let wy = 3; wy < bh - 3; wy += 4) {
          for (let wx = 2; wx < bw - 2; wx += 3) {
            const ws = Math.sin((idx * 31 + wx * 13 + wy * 7) * 12.9898) * 43758.5453;
            const wr = ws - Math.floor(ws);
            if (wr > 0.58) {
              windows.push({
                rx: wx,
                ry: wy,
                lit: wr > 0.68,
                phase: wr * Math.PI * 2,
              });
            }
          }
        }

        buildings.push({ x: bx, w: bw, h: bh, spire, windows });
        bx += bw - 1;
        idx++;
      }

      // Generate diagonal pixel rain
      const dropCount = Math.max(30, Math.floor((w * h) / 190));
      rain = Array.from({ length: dropCount }, (_, i) => {
        const s1 = Math.sin(i * 127.1 + 31.7) * 43758.5453;
        const s2 = Math.sin(i * 269.5 + 83.3) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);
        return {
          x: r1 * w,
          y: r2 * h,
          speed: 28 + r1 * 24,
          len: 2 + Math.floor(r2 * 2),
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const cw = Math.max(1, Math.floor(rect.width));
      const ch = Math.max(1, Math.floor(rect.height));
      vw = Math.max(64, Math.ceil(cw / pixelScale));
      vh = Math.max(32, Math.ceil(ch / pixelScale));

      canvas.width = vw;
      canvas.height = vh;
      ctx.imageSmoothingEnabled = false;
      initScene(vw, vh);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const drawBatman = (bx: number, by: number, t: number) => {
      const x = Math.round(bx);
      const y = Math.round(by);
      const capeWave1 = Math.round(Math.sin(t * 5.2) * 1.4);
      const capeWave2 = Math.round(Math.sin(t * 5.2 - 1.2) * 2.2);

      // Rooftop ledge under Batman
      ctx.fillStyle = "#090c14";
      ctx.fillRect(x - 10, y, 22, vh - y);
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(x - 10, y, 22, 1);

      // Billowing pixel cape (flows left in the wind)
      ctx.fillStyle = "#05070d";
      ctx.fillRect(x - 4, y - 9, 4, 9);
      ctx.fillRect(x - 7, y - 8 + Math.min(0, capeWave1), 4, 8);
      ctx.fillRect(x - 10, y - 6 + capeWave1, 4, 6);
      ctx.fillRect(x - 13, y - 4 + capeWave2, 4, 4);
      // Subtle yellow rim light on cape top from Bat-Signal
      ctx.fillStyle = "rgba(251, 228, 0, 0.35)";
      ctx.fillRect(x - 7, y - 8 + Math.min(0, capeWave1), 3, 1);

      // Boots & legs
      ctx.fillStyle = "#0b0f1a";
      ctx.fillRect(x - 1, y - 4, 2, 4);
      ctx.fillRect(x + 2, y - 4, 2, 4);

      // Torso & shoulders
      ctx.fillStyle = "#0d1321";
      ctx.fillRect(x - 2, y - 10, 7, 6);
      // Utility belt (iconic yellow!)
      ctx.fillStyle = "#fbe400";
      ctx.fillRect(x - 1, y - 5, 5, 1);

      // Head & iconic pointy Bat ears
      ctx.fillStyle = "#070a12";
      ctx.fillRect(x, y - 14, 4, 4);
      ctx.fillRect(x, y - 16, 1, 2); // left ear
      ctx.fillRect(x + 3, y - 16, 1, 2); // right ear

      // Glowing white pixel eyes
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(x + 1, y - 13, 1, 1);
      ctx.fillRect(x + 3, y - 13, 1, 1);
    };

    const startTime = performance.now();

    const draw = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - startTime) / 1000;

      // Occasional distant Gotham lightning flash
      const flashCycle = t % 7.5;
      const lightning =
        !prefersReducedMotion && flashCycle > 7.15 && flashCycle < 7.32
          ? 0.22
          : 0;

      // 1. Moody Gotham Night Sky Bands
      ctx.fillStyle = lightning > 0 ? "#182038" : "#070912";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = lightning > 0 ? "#1e2947" : "#0c1122";
      ctx.fillRect(0, Math.floor(vh * 0.28), vw, Math.ceil(vh * 0.72));
      ctx.fillStyle = "#12182b";
      ctx.fillRect(0, Math.floor(vh * 0.56), vw, Math.ceil(vh * 0.44));

      // 2. Drifting Dark Pixel Storm Clouds
      const cloudDrift = t * 2.8;
      ctx.fillStyle = "rgba(30, 41, 59, 0.45)";
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 42 + cloudDrift) % (vw + 36)) - 18;
        const cy = 6 + (i % 3) * 7;
        ctx.fillRect(Math.floor(cx), cy, 24, 3);
        ctx.fillRect(Math.floor(cx) + 4, cy - 2, 14, 2);
      }

      // 3. Glowing Yellow Bat-Signal Beam + Emblem in the Clouds
      const sway = Math.sin(t * 0.7) * 3.5;
      const sigX = Math.floor(vw * 0.34 + sway);
      const sigY = Math.floor(vh * 0.29 + Math.cos(t * 0.5) * 1.2);
      const sigR = Math.max(8, Math.min(12, Math.floor(vh * 0.21)));

      // Spotlight beam cone from rooftop projector up to sky circle
      const projX = Math.floor(vw * 0.14);
      const projY = Math.floor(vh * 0.88);
      ctx.fillStyle = "rgba(251, 228, 0, 0.11)";
      ctx.beginPath();
      ctx.moveTo(projX - 2, projY);
      ctx.lineTo(projX + 3, projY);
      ctx.lineTo(sigX + sigR, sigY + 2);
      ctx.lineTo(sigX - sigR, sigY - 2);
      ctx.closePath();
      ctx.fill();

      // Pixelated glowing yellow Bat-Signal circle
      for (let py = sigY - sigR - 2; py <= sigY + sigR + 2; py++) {
        for (let px = sigX - sigR - 2; px <= sigX + sigR + 2; px++) {
          const d = Math.sqrt((px - sigX) ** 2 + (py - sigY) ** 2);
          if (d <= sigR) {
            ctx.fillStyle = d <= sigR - 2 ? "#fbe400" : "#facc15";
            ctx.fillRect(px, py, 1, 1);
          } else if (d <= sigR + 2) {
            ctx.fillStyle = "rgba(251, 228, 0, 0.28)";
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      // Crisp Pixel Bat Emblem inside the Bat-Signal
      const emblemStartX = sigX - Math.floor(BAT_EMBLEM[0].length / 2);
      const emblemStartY = sigY - Math.floor(BAT_EMBLEM.length / 2);
      ctx.fillStyle = "#090b10";
      for (let r = 0; r < BAT_EMBLEM.length; r++) {
        for (let c = 0; c < BAT_EMBLEM[r].length; c++) {
          if (BAT_EMBLEM[r][c] === "1") {
            ctx.fillRect(emblemStartX + c, emblemStartY + r, 1, 1);
          }
        }
      }

      // 4. Gothic Gotham City Skyline
      for (const b of buildings) {
        const topY = vh - b.h;
        ctx.fillStyle = "#0a0e1a";
        ctx.fillRect(b.x, topY, b.w, b.h);

        // Subtle rooftop highlight
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(b.x, topY, b.w, 1);

        // Gothic spire
        if (b.spire) {
          const mid = b.x + Math.floor(b.w / 2);
          ctx.fillStyle = "#0a0e1a";
          ctx.fillRect(mid - 1, topY - 4, 3, 4);
          ctx.fillRect(mid, topY - 8, 1, 4);
          // Tiny red aviation warning light
          if (Math.floor(t * 2 + b.x) % 2 === 0) {
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(mid, topY - 9, 1, 1);
          }
        }

        // Lit apartment windows
        for (const win of b.windows) {
          const flicker = Math.sin(t * 0.9 + win.phase) > -0.75;
          if (!win.lit && flicker) continue;
          ctx.fillStyle = win.lit
            ? "rgba(251, 228, 0, 0.72)"
            : "rgba(148, 163, 184, 0.35)";
          ctx.fillRect(b.x + win.rx, topY + win.ry, 1, 2);
        }
      }

      // 5. Batman Silhouette on Rooftop Ledge (Right-Center)
      drawBatman(Math.floor(vw * 0.74), Math.floor(vh * 0.78), t);

      // 6. Soft Diagonal Gotham Pixel Rain
      ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
      for (const drop of rain) {
        const ry = (drop.y + t * drop.speed) % vh;
        const rx = (drop.x - t * drop.speed * 0.22 + vw * 10) % vw;
        ctx.fillRect(Math.floor(rx), Math.floor(ry), 1, drop.len);
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [mediaSrc]);

  if (mediaSrc) {
    const isVideo = /\.(mp4|webm|ogg)$/i.test(mediaSrc);
    return (
      <div className={`relative overflow-hidden bg-[#070912] ${className}`}>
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
          <img
            src={mediaSrc}
            alt="Animated cover banner"
            className="h-full w-full object-cover"
          />
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#070912] ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
        style={{ imageRendering: "pixelated" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/40 to-transparent"
      />
    </div>
  );
};

export default AnimatedBanner;
