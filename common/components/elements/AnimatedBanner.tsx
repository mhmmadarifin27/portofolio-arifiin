"use client";

import React, { useEffect, useRef } from "react";
import { ThemeId, useTheme } from "@/common/stores/theme";

interface AnimatedBannerProps {
  /**
   * Optional custom animated media path inside /public (e.g. "/images/banner.mp4" or "/images/banner.gif").
   * When omitted, renders 6 distinct handcrafted animated pixel-art scenes matching each theme.
   */
  mediaSrc?: string;
  className?: string;
}

const BAT_EMBLEM = [
  "001000101000100",
  "011101111101110",
  "111111111111111",
  "111111111111111",
  "011011111110110",
  "000001111100000",
  "000000010000000",
];

function hash01(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

const AnimatedBanner: React.FC<AnimatedBannerProps> = ({
  mediaSrc,
  className = "h-44 w-full",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef<ThemeId>(theme);

  useEffect(() => {
    themeRef.current = theme;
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

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const cw = Math.max(1, Math.floor(rect.width));
      const ch = Math.max(1, Math.floor(rect.height));
      vw = Math.max(64, Math.ceil(cw / pixelScale));
      vh = Math.max(32, Math.ceil(ch / pixelScale));
      canvas.width = vw;
      canvas.height = vh;
      ctx.imageSmoothingEnabled = false;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // -----------------------------------------------------------------------
    // 1. DARK THEME: Batman Gotham Night & Bat-Signal
    // -----------------------------------------------------------------------
    const drawGothamBatman = (t: number) => {
      const flashCycle = t % 7.5;
      const lightning =
        !prefersReducedMotion && flashCycle > 7.15 && flashCycle < 7.32;

      ctx.fillStyle = lightning ? "#182038" : "#070912";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = lightning ? "#1e2947" : "#0c1122";
      ctx.fillRect(0, Math.floor(vh * 0.28), vw, Math.ceil(vh * 0.72));
      ctx.fillStyle = "#12182b";
      ctx.fillRect(0, Math.floor(vh * 0.56), vw, Math.ceil(vh * 0.44));

      // Drifting dark storm clouds
      ctx.fillStyle = "rgba(30, 41, 59, 0.45)";
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 42 + t * 2.8) % (vw + 36)) - 18;
        const cy = 6 + (i % 3) * 7;
        ctx.fillRect(Math.floor(cx), cy, 24, 3);
        ctx.fillRect(Math.floor(cx) + 4, cy - 2, 14, 2);
      }

      // Bat-Signal beam + circle + emblem
      const sigX = Math.floor(vw * 0.34 + Math.sin(t * 0.7) * 3.5);
      const sigY = Math.floor(vh * 0.29 + Math.cos(t * 0.5) * 1.2);
      const sigR = Math.max(8, Math.min(12, Math.floor(vh * 0.21)));

      ctx.fillStyle = "rgba(251, 228, 0, 0.12)";
      ctx.beginPath();
      ctx.moveTo(Math.floor(vw * 0.14) - 2, Math.floor(vh * 0.88));
      ctx.lineTo(Math.floor(vw * 0.14) + 3, Math.floor(vh * 0.88));
      ctx.lineTo(sigX + sigR, sigY + 2);
      ctx.lineTo(sigX - sigR, sigY - 2);
      ctx.closePath();
      ctx.fill();

      for (let py = sigY - sigR - 2; py <= sigY + sigR + 2; py++) {
        for (let px = sigX - sigR - 2; px <= sigX + sigR + 2; px++) {
          const d = Math.hypot(px - sigX, py - sigY);
          if (d <= sigR) {
            ctx.fillStyle = d <= sigR - 2 ? "#fbe400" : "#facc15";
            ctx.fillRect(px, py, 1, 1);
          } else if (d <= sigR + 2) {
            ctx.fillStyle = "rgba(251, 228, 0, 0.28)";
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      const ex = sigX - Math.floor(BAT_EMBLEM[0].length / 2);
      const ey = sigY - Math.floor(BAT_EMBLEM.length / 2);
      ctx.fillStyle = "#090b10";
      for (let r = 0; r < BAT_EMBLEM.length; r++) {
        for (let c = 0; c < BAT_EMBLEM[r].length; c++) {
          if (BAT_EMBLEM[r][c] === "1") ctx.fillRect(ex + c, ey + r, 1, 1);
        }
      }

      // Gotham skyline
      let bx = 0;
      let idx = 0;
      while (bx < vw) {
        const bw = 9 + Math.floor(hash01(idx * 3.1) * 12);
        const bh = Math.floor(vh * (0.22 + hash01(idx * 7.7) * 0.34));
        const topY = vh - bh;
        ctx.fillStyle = "#0a0e1a";
        ctx.fillRect(bx, topY, bw, bh);
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(bx, topY, bw, 1);

        if (idx % 3 === 1 && bw >= 11) {
          const mid = bx + Math.floor(bw / 2);
          ctx.fillStyle = "#0a0e1a";
          ctx.fillRect(mid - 1, topY - 4, 3, 4);
          ctx.fillRect(mid, topY - 8, 1, 4);
          if (Math.floor(t * 2 + bx) % 2 === 0) {
            ctx.fillStyle = "#ef4444";
            ctx.fillRect(mid, topY - 9, 1, 1);
          }
        }

        for (let wy = 3; wy < bh - 3; wy += 4) {
          for (let wx = 2; wx < bw - 2; wx += 3) {
            const wr = hash01(idx * 31 + wx * 13 + wy * 7);
            if (wr > 0.65) {
              ctx.fillStyle =
                wr > 0.72
                  ? "rgba(251, 228, 0, 0.72)"
                  : "rgba(148, 163, 184, 0.35)";
              ctx.fillRect(bx + wx, topY + wy, 1, 2);
            }
          }
        }
        bx += bw - 1;
        idx++;
      }

      // Batman silhouette on rooftop
      const x = Math.floor(vw * 0.74);
      const y = Math.floor(vh * 0.78);
      const w1 = Math.round(Math.sin(t * 5.2) * 1.4);
      const w2 = Math.round(Math.sin(t * 5.2 - 1.2) * 2.2);

      ctx.fillStyle = "#090c14";
      ctx.fillRect(x - 10, y, 22, vh - y);
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(x - 10, y, 22, 1);

      ctx.fillStyle = "#05070d";
      ctx.fillRect(x - 4, y - 9, 4, 9);
      ctx.fillRect(x - 7, y - 8 + Math.min(0, w1), 4, 8);
      ctx.fillRect(x - 10, y - 6 + w1, 4, 6);
      ctx.fillRect(x - 13, y - 4 + w2, 4, 4);
      ctx.fillStyle = "rgba(251, 228, 0, 0.35)";
      ctx.fillRect(x - 7, y - 8 + Math.min(0, w1), 3, 1);

      ctx.fillStyle = "#0b0f1a";
      ctx.fillRect(x - 1, y - 4, 2, 4);
      ctx.fillRect(x + 2, y - 4, 2, 4);
      ctx.fillStyle = "#0d1321";
      ctx.fillRect(x - 2, y - 10, 7, 6);
      ctx.fillStyle = "#fbe400";
      ctx.fillRect(x - 1, y - 5, 5, 1);
      ctx.fillStyle = "#070a12";
      ctx.fillRect(x, y - 14, 4, 4);
      ctx.fillRect(x, y - 16, 1, 2);
      ctx.fillRect(x + 3, y - 16, 1, 2);
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(x + 1, y - 13, 1, 1);
      ctx.fillRect(x + 3, y - 13, 1, 1);

      // Diagonal Gotham rain
      ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
      for (let i = 0; i < 42; i++) {
        const speed = 28 + hash01(i * 4.3) * 24;
        const ry = (hash01(i * 9.1) * vh + t * speed) % vh;
        const rx = (hash01(i * 2.7) * vw - t * speed * 0.22 + vw * 10) % vw;
        ctx.fillRect(Math.floor(rx), Math.floor(ry), 1, 3);
      }
    };

    // -----------------------------------------------------------------------
    // 2. LIGHT THEME: Sunny Pixel Sky, Rolling Hills & Hot Air Balloons
    // -----------------------------------------------------------------------
    const drawSunnyBalloons = (t: number) => {
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#7dd3fc";
      ctx.fillRect(0, Math.floor(vh * 0.3), vw, Math.ceil(vh * 0.7));
      ctx.fillStyle = "#bae6fd";
      ctx.fillRect(0, Math.floor(vh * 0.6), vw, Math.ceil(vh * 0.4));

      // Pixel sun
      const sunX = Math.floor(vw * 0.84);
      const sunY = Math.floor(vh * 0.24);
      for (let py = sunY - 8; py <= sunY + 8; py++) {
        for (let px = sunX - 8; px <= sunX + 8; px++) {
          const d = Math.hypot(px - sunX, py - sunY);
          if (d <= 5) {
            ctx.fillStyle = "#fef08a";
            ctx.fillRect(px, py, 1, 1);
          } else if (d <= 7.5) {
            ctx.fillStyle = "rgba(254, 240, 138, 0.4)";
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      // Drifting fluffy white clouds
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 48 + t * (2.5 + (i % 3))) % (vw + 34)) - 18;
        const cy = 8 + (i % 3) * 9;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(Math.floor(cx), cy, 18, 4);
        ctx.fillRect(Math.floor(cx) + 3, cy - 2, 11, 2);
        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(Math.floor(cx) + 1, cy + 4, 16, 1);
      }

      // Floating colorful pixel hot air balloons
      const balloons = [
        { baseX: 0.22, baseY: 0.36, c1: "#ef4444", c2: "#fef08a", spd: 2.2 },
        { baseX: 0.56, baseY: 0.28, c1: "#f59e0b", c2: "#ffffff", spd: 1.6 },
        { baseX: 0.72, baseY: 0.44, c1: "#ec4899", c2: "#fbcfe8", spd: 2.8 },
      ];
      balloons.forEach((b, i) => {
        const bx = Math.floor(((b.baseX * vw + t * b.spd) % (vw + 20)) - 10);
        const by = Math.floor(b.baseY * vh + Math.sin(t * 1.8 + i * 2) * 2.5);
        // Balloon canopy
        ctx.fillStyle = b.c1;
        ctx.fillRect(bx - 3, by - 5, 7, 5);
        ctx.fillRect(bx - 2, by - 6, 5, 1);
        ctx.fillRect(bx - 2, by, 5, 2);
        ctx.fillStyle = b.c2;
        ctx.fillRect(bx - 1, by - 5, 3, 5);
        // Strings & basket
        ctx.fillStyle = "#78350f";
        ctx.fillRect(bx - 1, by + 2, 1, 2);
        ctx.fillRect(bx + 1, by + 2, 1, 2);
        ctx.fillRect(bx - 1, by + 4, 3, 2);
      });

      // Layered rolling green pixel hills
      for (let x = 0; x < vw; x++) {
        const h1 = Math.floor(vh * 0.74 + Math.sin(x * 0.045) * 4);
        const h2 = Math.floor(vh * 0.83 + Math.cos(x * 0.065 + 1.2) * 3.5);
        ctx.fillStyle = "#4ade80";
        ctx.fillRect(x, h1, 1, vh - h1);
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(x, h2, 1, vh - h2);
      }
    };

    // -----------------------------------------------------------------------
    // 3. GREEN THEME: Cyber Matrix Digital Rain & Neon Grid Horizon
    // -----------------------------------------------------------------------
    const drawCyberMatrix = (t: number) => {
      ctx.fillStyle = "#030e09";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#061a11";
      ctx.fillRect(0, Math.floor(vh * 0.52), vw, Math.ceil(vh * 0.48));

      // Cascading Matrix digital rain columns
      for (let x = 2; x < vw; x += 4) {
        const speed = 14 + hash01(x * 5.7) * 22;
        const headY = (hash01(x * 13.1) * vh * 2 + t * speed) % (vh + 22);
        for (let k = 0; k < 10; k++) {
          const py = Math.floor(headY - k * 2);
          if (py < 0 || py >= vh * 0.72) continue;
          const alpha = (1 - k / 10) * 0.85;
          ctx.fillStyle =
            k === 0
              ? "#ecfdf5"
              : `rgba(16, 185, 129, ${alpha.toFixed(2)})`;
          ctx.fillRect(x, py, 2, 1);
        }
      }

      // Neon cyber grid floor (retro synthwave perspective)
      const horizonY = Math.floor(vh * 0.66);
      ctx.fillStyle = "#10b981";
      ctx.fillRect(0, horizonY, vw, 1);

      for (let row = 1; row <= 6; row++) {
        const progress = ((row + (t * 2) % 1) / 6);
        const y = Math.floor(horizonY + Math.pow(progress, 1.8) * (vh - horizonY));
        ctx.fillStyle = `rgba(16, 185, 129, ${(0.25 + progress * 0.55).toFixed(2)})`;
        ctx.fillRect(0, y, vw, 1);
      }

      const cx = vw / 2;
      ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 8, horizonY);
        ctx.lineTo(cx + i * 28, vh);
        ctx.stroke();
      }

      // Pulsing emerald cyber radar ring in center sky
      const rx = Math.floor(vw * 0.5);
      const ry = Math.floor(vh * 0.36);
      const rr = Math.floor(9 + Math.sin(t * 2.5) * 1.5);
      for (let a = 0; a < 24; a++) {
        const ang = (a / 24) * Math.PI * 2 + t * 0.9;
        const px = Math.round(rx + Math.cos(ang) * rr);
        const py = Math.round(ry + Math.sin(ang) * rr);
        ctx.fillStyle = a % 3 === 0 ? "#6ee7b7" : "#10b981";
        ctx.fillRect(px, py, 1, 1);
      }
      ctx.fillStyle = "#34d399";
      ctx.fillRect(rx - 2, ry - 2, 5, 5);
      ctx.fillStyle = "#030e09";
      ctx.fillRect(rx - 1, ry - 1, 3, 3);
    };

    // -----------------------------------------------------------------------
    // 4. BLUE THEME: Pixel-Art Space, Curved Earth Horizon & Satellite
    // -----------------------------------------------------------------------
    const drawSpaceEarth = (t: number) => {
      ctx.fillStyle = "#040b18";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#081730";
      ctx.fillRect(0, Math.floor(vh * 0.35), vw, Math.ceil(vh * 0.65));

      // Twinkling stars
      for (let i = 0; i < 45; i++) {
        const sx = Math.floor(hash01(i * 11.3) * vw);
        const sy = Math.floor(hash01(i * 19.7) * vh * 0.65);
        const tw = Math.sin(t * (1.5 + hash01(i) * 2) + i) * 0.5 + 0.5;
        if (tw < 0.25) continue;
        ctx.fillStyle = `rgba(186, 230, 253, ${(0.3 + tw * 0.7).toFixed(2)})`;
        ctx.fillRect(sx, sy, 1, 1);
      }

      // Shooting star
      const sc = t % 5.0;
      if (!prefersReducedMotion && sc < 0.85) {
        const prog = sc / 0.85;
        const sx = Math.floor(vw * 0.15 + prog * vw * 0.55);
        const sy = Math.floor(vh * 0.1 + prog * vh * 0.22);
        for (let k = 0; k < 7; k++) {
          ctx.fillStyle = `rgba(56, 189, 248, ${(1 - k / 7).toFixed(2)})`;
          ctx.fillRect(sx - k * 2, sy - Math.floor(k * 0.7), 2, 1);
        }
      }

      // Curved Earth horizon
      const cx = vw * 0.5;
      const radius = Math.max(vw * 0.92, vh * 3.1);
      const cy = vh * 0.42 + radius;
      const startY = Math.max(0, Math.floor(cy - radius - 3));
      for (let py = startY; py < vh; py++) {
        const dy = py - cy;
        for (let px = 0; px < vw; px++) {
          const dx = px - cx;
          const dist = Math.hypot(dx, dy);
          if (dist > radius && dist <= radius + 3) {
            ctx.fillStyle = dist <= radius + 1.3 ? "#bae6fd" : "rgba(56, 189, 248, 0.55)";
            ctx.fillRect(px, py, 1, 1);
            continue;
          }
          if (dist > radius) continue;
          const lx = (px + t * 4.5) * 0.055;
          const ly = py * 0.075;
          const land = Math.sin(lx) * Math.cos(ly * 0.9) + 0.5 * Math.sin(lx * 1.9 + 1.4) * Math.sin(ly * 1.5);
          const clx = (px + t * 9.5) * 0.068;
          const cloud = Math.sin(clx + Math.sin(py * 0.14)) * Math.cos(py * 0.18);
          if (cloud > 0.68) ctx.fillStyle = "#f0f9ff";
          else if (land > 0.3) ctx.fillStyle = land > 0.65 ? "#22d3ee" : "#0ea5e9";
          else ctx.fillStyle = radius - dist < 14 ? "#0284c7" : "#0c4a6e";
          ctx.fillRect(px, py, 1, 1);
        }
      }

      // Orbiting satellite
      const satX = Math.round(((t * 5.2 + vw * 0.35) % (vw + 28)) - 14);
      const satY = Math.max(6, Math.floor(vh * 0.22 - Math.sin((satX / vw) * Math.PI) * 5));
      ctx.fillStyle = "#0369a1";
      ctx.fillRect(satX - 7, satY, 5, 3);
      ctx.fillRect(satX + 5, satY - 1, 5, 3);
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(satX - 1, satY - 1, 4, 4);
      ctx.fillStyle = Math.floor(t * 2.5) % 2 === 0 ? "#38bdf8" : "#ffffff";
      ctx.fillRect(satX + 1, satY - 3, 1, 2);
    };

    // -----------------------------------------------------------------------
    // 5. BROWN THEME: Cozy Sunset Mountains, Pine Forest & Campfire Embers
    // -----------------------------------------------------------------------
    const drawSunsetCampfire = (t: number) => {
      // Warm amber/espresso sunset bands
      ctx.fillStyle = "#1c110b";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#3b1d12";
      ctx.fillRect(0, Math.floor(vh * 0.22), vw, Math.ceil(vh * 0.78));
      ctx.fillStyle = "#7c2d12";
      ctx.fillRect(0, Math.floor(vh * 0.44), vw, Math.ceil(vh * 0.56));
      ctx.fillStyle = "#b45309";
      ctx.fillRect(0, Math.floor(vh * 0.62), vw, Math.ceil(vh * 0.38));

      // Low glowing setting sun
      const sx = Math.floor(vw * 0.32);
      const sy = Math.floor(vh * 0.58);
      for (let py = sy - 10; py <= sy + 10; py++) {
        for (let px = sx - 10; px <= sx + 10; px++) {
          const d = Math.hypot(px - sx, py - sy);
          if (d <= 8) {
            ctx.fillStyle = py % 2 === 0 ? "#fde68a" : "#fbbf24";
            ctx.fillRect(px, py, 1, 1);
          } else if (d <= 10.5) {
            ctx.fillStyle = "rgba(251, 191, 36, 0.3)";
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      // Layered silhouette mountains
      for (let x = 0; x < vw; x++) {
        const m1 = Math.floor(
          vh * 0.62 - Math.abs(Math.sin(x * 0.032 + 0.5)) * vh * 0.24,
        );
        const m2 = Math.floor(
          vh * 0.74 - Math.abs(Math.cos(x * 0.048)) * vh * 0.16,
        );
        ctx.fillStyle = "#291810";
        ctx.fillRect(x, m1, 1, vh - m1);
        ctx.fillStyle = "#170e09";
        ctx.fillRect(x, m2, 1, vh - m2);
      }

      // Foreground cliff & pixel pine trees
      const groundY = Math.floor(vh * 0.84);
      ctx.fillStyle = "#0f0906";
      ctx.fillRect(0, groundY, vw, vh - groundY);

      const treeXs = [0.1, 0.17, 0.84, 0.91];
      treeXs.forEach((ratio) => {
        const tx = Math.floor(vw * ratio);
        ctx.fillStyle = "#0f0906";
        ctx.fillRect(tx, groundY - 9, 1, 9);
        ctx.fillRect(tx - 1, groundY - 7, 3, 2);
        ctx.fillRect(tx - 2, groundY - 5, 5, 2);
        ctx.fillRect(tx - 3, groundY - 3, 7, 2);
      });

      // Cozy flickering pixel campfire on the right
      const fx = Math.floor(vw * 0.68);
      const fy = groundY;
      ctx.fillStyle = "#451a03";
      ctx.fillRect(fx - 3, fy - 1, 7, 2);

      const flicker = Math.floor(Math.sin(t * 11) * 1.4);
      ctx.fillStyle = "#ea580c";
      ctx.fillRect(fx - 2, fy - 4, 5, 3);
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(fx - 1, fy - 6 + Math.min(0, flicker), 3, 4);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(fx, fy - 4, 1, 2);

      // Rising warm fire embers
      for (let i = 0; i < 16; i++) {
        const prog = ((t * 0.35 + hash01(i * 6.3)) % 1);
        const ex = Math.floor(fx + Math.sin(t * 2.5 + i * 3) * (4 + prog * 8));
        const ey = Math.floor(fy - 5 - prog * vh * 0.6);
        ctx.fillStyle = `rgba(251, 191, 36, ${(1 - prog).toFixed(2)})`;
        ctx.fillRect(ex, ey, 1, 1);
      }
    };

    // -----------------------------------------------------------------------
    // 6. PINK THEME: Japanese Sakura Night, Full Moon & Torii Gate
    // -----------------------------------------------------------------------
    const drawSakuraTorii = (t: number) => {
      ctx.fillStyle = "#160714";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#2b0f27";
      ctx.fillRect(0, Math.floor(vh * 0.34), vw, Math.ceil(vh * 0.66));
      ctx.fillStyle = "#4a1540";
      ctx.fillRect(0, Math.floor(vh * 0.66), vw, Math.ceil(vh * 0.34));

      // Glowing pale-pink full moon
      const mx = Math.floor(vw * 0.5);
      const my = Math.floor(vh * 0.42);
      const mr = Math.max(9, Math.floor(vh * 0.24));
      for (let py = my - mr - 3; py <= my + mr + 3; py++) {
        for (let px = mx - mr - 3; px <= mx + mr + 3; px++) {
          const d = Math.hypot(px - mx, py - my);
          if (d <= mr) {
            ctx.fillStyle = "#fdf2f8";
            ctx.fillRect(px, py, 1, 1);
          } else if (d <= mr + 3) {
            ctx.fillStyle = "rgba(244, 114, 182, 0.32)";
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      // Ground & Silhouette Japanese Torii Gate centered against the moon
      const gy = Math.floor(vh * 0.8);
      ctx.fillStyle = "#120610";
      ctx.fillRect(0, gy, vw, vh - gy);

      const gx = mx;
      // Torii pillars
      ctx.fillStyle = "#1a0616";
      ctx.fillRect(gx - 7, gy - 15, 2, 15);
      ctx.fillRect(gx + 6, gy - 15, 2, 15);
      // Lower crossbeam (Nuki)
      ctx.fillRect(gx - 10, gy - 12, 21, 2);
      // Upper curved lintel (Kasagi)
      ctx.fillStyle = "#ec4899";
      ctx.fillRect(gx - 13, gy - 17, 27, 2);
      ctx.fillRect(gx - 14, gy - 18, 3, 1);
      ctx.fillRect(gx + 12, gy - 18, 3, 1);
      ctx.fillStyle = "#1a0616";
      ctx.fillRect(gx - 12, gy - 16, 25, 2);
      ctx.fillRect(gx, gy - 14, 1, 3);

      // Blossoming pixel Sakura tree branch on left
      ctx.fillStyle = "#1a0616";
      ctx.fillRect(0, Math.floor(vh * 0.22), 18, 2);
      ctx.fillRect(14, Math.floor(vh * 0.24), 8, 2);
      const blossoms = [
        [4, 0.16, 9, 5],
        [12, 0.19, 10, 5],
        [20, 0.22, 8, 4],
      ];
      blossoms.forEach(([bx, by, bw, bh]) => {
        ctx.fillStyle = "#f472b6";
        ctx.fillRect(bx, Math.floor(vh * by), bw, bh);
        ctx.fillStyle = "#fbcfe8";
        ctx.fillRect(bx + 2, Math.floor(vh * by) + 1, bw - 4, 2);
      });

      // Falling pink sakura petals drifting across the sky
      for (let i = 0; i < 34; i++) {
        const spdY = 6 + hash01(i * 3.7) * 8;
        const spdX = 4 + hash01(i * 8.1) * 6;
        const py = (hash01(i * 5.1) * vh + t * spdY) % vh;
        const px =
          (hash01(i * 11.9) * vw + t * spdX + Math.sin(t * 2 + i) * 4) % vw;
        ctx.fillStyle = i % 2 === 0 ? "#f9a8d4" : "#f472b6";
        ctx.fillRect(Math.floor(px), Math.floor(py), 2, 1);
      }
    };

    const startTime = performance.now();

    const draw = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - startTime) / 1000;
      const current = themeRef.current;

      switch (current) {
        case "dark":
          drawGothamBatman(t);
          break;
        case "light":
          drawSunnyBalloons(t);
          break;
        case "green":
          drawCyberMatrix(t);
          break;
        case "blue":
          drawSpaceEarth(t);
          break;
        case "brown":
          drawSunsetCampfire(t);
          break;
        case "pink":
          drawSakuraTorii(t);
          break;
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
