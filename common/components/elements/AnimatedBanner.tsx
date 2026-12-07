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
    // 2. LIGHT THEME: Classic Pixel-Art Mario Bros World (Running & Jumping!)
    // -----------------------------------------------------------------------
    const drawMarioBros = (t: number) => {
      // Classic bright Mario sky
      ctx.fillStyle = "#5c94fc";
      ctx.fillRect(0, 0, vw, vh);

      // Scrolling classic white pixel clouds
      for (let i = 0; i < 5; i++) {
        const cx = Math.floor(((i * 52 + t * 3.5) % (vw + 30)) - 16);
        const cy = 7 + (i % 2) * 8;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(cx, cy, 16, 4);
        ctx.fillRect(cx + 3, cy - 2, 10, 2);
        ctx.fillStyle = "#bfdbfe";
        ctx.fillRect(cx + 1, cy + 4, 14, 1);
      }

      // Ground brick floor
      const groundY = Math.floor(vh * 0.8);
      ctx.fillStyle = "#c84c0c";
      ctx.fillRect(0, groundY, vw, vh - groundY);
      ctx.fillStyle = "#fc9838";
      ctx.fillRect(0, groundY, vw, 1);
      // Brick mortar grid lines
      ctx.fillStyle = "#7c2d12";
      for (let by = groundY + 3; by < vh; by += 4) {
        ctx.fillRect(0, by, vw, 1);
      }
      const scrollOff = Math.floor((t * 14) % 8);
      for (let bx = -scrollOff; bx < vw; bx += 8) {
        ctx.fillRect(bx, groundY + 1, 1, 3);
        ctx.fillRect(bx + 4, groundY + 4, 1, 4);
      }

      // Background green Mario hills & bushes
      const hillX = Math.floor(vw * 0.14);
      ctx.fillStyle = "#16a34a";
      ctx.fillRect(hillX, groundY - 8, 22, 8);
      ctx.fillRect(hillX + 3, groundY - 12, 16, 4);
      ctx.fillRect(hillX + 7, groundY - 15, 8, 3);
      ctx.fillStyle = "#4ade80";
      ctx.fillRect(hillX + 8, groundY - 13, 2, 3);
      ctx.fillRect(hillX + 14, groundY - 9, 2, 3);

      // Iconic Green Warp Pipe on the right
      const pipeX = Math.floor(vw * 0.78);
      const pipeH = 14;
      ctx.fillStyle = "#16a34a";
      ctx.fillRect(pipeX, groundY - pipeH, 12, pipeH);
      ctx.fillRect(pipeX - 1, groundY - pipeH, 14, 4);
      ctx.fillStyle = "#4ade80";
      ctx.fillRect(pipeX + 2, groundY - pipeH + 1, 2, pipeH - 1);
      ctx.fillRect(pipeX, groundY - pipeH + 1, 2, 2);
      ctx.fillStyle = "#14532d";
      ctx.fillRect(pipeX + 9, groundY - pipeH, 3, pipeH);
      ctx.fillRect(pipeX - 1, groundY - pipeH, 14, 1);
      ctx.fillRect(pipeX - 1, groundY - pipeH + 4, 14, 1);

      // Floating Brick + Golden '?' Question Block platform
      const platX = Math.floor(vw * 0.42);
      const platY = Math.floor(groundY - 20);

      // Mario running & periodically jumping right under the '?' block
      const runCycle = t % 3.4;
      const isJumping = runCycle > 1.3 && runCycle < 1.95;
      const jumpProgress = isJumping ? (runCycle - 1.3) / 0.65 : 0;
      const jumpArc = isJumping ? Math.sin(jumpProgress * Math.PI) * 12 : 0;
      const hitBlock = isJumping && jumpProgress > 0.35 && jumpProgress < 0.65;

      const blockBump = hitBlock ? -2 : 0;

      // Draw 3 blocks: Brick | ? Block | Brick
      const drawBrick = (bx: number, by: number) => {
        ctx.fillStyle = "#b45309";
        ctx.fillRect(bx, by, 7, 7);
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(bx, by, 7, 1);
        ctx.fillStyle = "#451a03";
        ctx.fillRect(bx, by + 3, 7, 1);
        ctx.fillRect(bx + 3, by, 1, 3);
        ctx.fillRect(bx + 5, by + 4, 1, 3);
      };
      drawBrick(platX - 8, platY);
      drawBrick(platX + 8, platY);

      // Golden '?' Block
      ctx.fillStyle = "#facc15";
      ctx.fillRect(platX, platY + blockBump, 7, 7);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(platX, platY + blockBump, 7, 1);
      ctx.fillRect(platX, platY + blockBump, 1, 7);
      ctx.fillStyle = "#b45309";
      ctx.fillRect(platX + 6, platY + blockBump, 1, 7);
      ctx.fillRect(platX, platY + 6 + blockBump, 7, 1);
      // Tiny '?' symbol
      ctx.fillStyle = "#78350f";
      ctx.fillRect(platX + 2, platY + 1 + blockBump, 3, 1);
      ctx.fillRect(platX + 4, platY + 2 + blockBump, 1, 1);
      ctx.fillRect(platX + 3, platY + 3 + blockBump, 1, 1);
      ctx.fillRect(platX + 3, platY + 5 + blockBump, 1, 1);

      // Popping golden coin when Mario hits the '?' block
      if (isJumping && jumpProgress > 0.4) {
        const coinProg = (jumpProgress - 0.4) / 0.6;
        const coinY = Math.floor(platY - 4 - Math.sin(coinProg * Math.PI) * 10);
        const coinW = Math.floor(t * 16) % 2 === 0 ? 3 : 1;
        ctx.fillStyle = "#fde047";
        ctx.fillRect(platX + 3 - Math.floor(coinW / 2), coinY, coinW, 5);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(platX + 3, coinY + 1, 1, 2);
      }

      // Floating collectible coins near the pipe
      for (let c = 0; c < 3; c++) {
        const coinX = Math.floor(vw * 0.61 + c * 6);
        const coinY = Math.floor(platY + 3 + Math.sin(t * 4 + c) * 1.2);
        const coinW = Math.floor(t * 6 + c) % 2 === 0 ? 3 : 2;
        ctx.fillStyle = "#facc15";
        ctx.fillRect(coinX, coinY, coinW, 4);
        ctx.fillStyle = "#fef9c3";
        ctx.fillRect(coinX, coinY, 1, 2);
      }

      // Pixel Mario character!
      const mx = Math.floor(platX + 2 + Math.sin(t * 1.8) * 16);
      const my = Math.floor(groundY - jumpArc);
      const step = Math.floor(t * 10) % 2;

      // Red Mario cap
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(mx - 2, my - 11, 6, 2);
      ctx.fillRect(mx - 1, my - 12, 4, 1);
      // Face + mustache
      ctx.fillStyle = "#fed7aa";
      ctx.fillRect(mx - 1, my - 9, 4, 3);
      ctx.fillStyle = "#451a03";
      ctx.fillRect(mx + 1, my - 9, 1, 1); // eye
      ctx.fillRect(mx, my - 7, 3, 1); // mustache
      // Red shirt + blue overalls
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(mx - 2, my - 6, 6, 2);
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(mx - 1, my - 5, 4, 3);
      // Yellow overall buttons
      ctx.fillStyle = "#facc15";
      ctx.fillRect(mx - 1, my - 5, 1, 1);
      ctx.fillRect(mx + 2, my - 5, 1, 1);
      // Animated running brown shoes
      ctx.fillStyle = "#78350f";
      if (isJumping) {
        ctx.fillRect(mx - 2, my - 2, 2, 2);
        ctx.fillRect(mx + 2, my - 3, 2, 2);
      } else {
        ctx.fillRect(mx - 2 + step, my - 2, 2, 2);
        ctx.fillRect(mx + 2 - step, my - 2, 2, 2);
      }
    };

    // -----------------------------------------------------------------------
    // 3. GREEN THEME: Doctor Doom in Latveria (Castle, Arcane Magic & Hooded Doom)
    // -----------------------------------------------------------------------
    const drawDoctorDoom = (t: number) => {
      const surge = !prefersReducedMotion && t % 6.2 > 5.85 && t % 6.2 < 6.08;

      // Dark Latverian emerald storm sky
      ctx.fillStyle = surge ? "#0a2e1f" : "#030d09";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = surge ? "#0f422d" : "#061b12";
      ctx.fillRect(0, Math.floor(vh * 0.3), vw, Math.ceil(vh * 0.7));
      ctx.fillStyle = "#0a271b";
      ctx.fillRect(0, Math.floor(vh * 0.62), vw, Math.ceil(vh * 0.38));

      // Swirling emerald storm clouds
      ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 44 + t * 2.5) % (vw + 34)) - 18;
        const cy = 5 + (i % 3) * 6;
        ctx.fillRect(Math.floor(cx), cy, 24, 3);
        ctx.fillRect(Math.floor(cx) + 4, cy - 2, 14, 2);
      }

      // Glowing Emerald Arcane Magic Circle in left sky
      const ax = Math.floor(vw * 0.3);
      const ay = Math.floor(vh * 0.32);
      const ar = Math.max(8, Math.floor(vh * 0.21));
      for (let a = 0; a < 28; a++) {
        const ang = (a / 28) * Math.PI * 2 + t * 1.1;
        const px = Math.round(ax + Math.cos(ang) * ar);
        const py = Math.round(ay + Math.sin(ang) * ar);
        ctx.fillStyle = a % 2 === 0 ? "#6ee7b7" : "#10b981";
        ctx.fillRect(px, py, 1, 1);
      }
      // Inner arcane rune diamond
      for (let a = 0; a < 4; a++) {
        const ang = (a / 4) * Math.PI * 2 - t * 1.4;
        const px = Math.round(ax + Math.cos(ang) * (ar - 3));
        const py = Math.round(ay + Math.sin(ang) * (ar - 3));
        ctx.fillStyle = "#ecfdf5";
        ctx.fillRect(px, py, 2, 2);
      }

      // Jagged emerald lightning bolt during surge
      if (surge) {
        ctx.fillStyle = "#a7f3d0";
        let lx = ax;
        for (let ly = ay + ar; ly < vh * 0.8; ly += 2) {
          lx += Math.round(Math.sin(ly * 1.3 + t * 20) * 2);
          ctx.fillRect(lx, ly, 1, 2);
        }
      }

      // Latverian Gothic Castle Silhouette on left-center mountain
      const baseCastleY = Math.floor(vh * 0.8);
      ctx.fillStyle = "#04110b";
      ctx.fillRect(0, baseCastleY, vw, vh - baseCastleY);
      const towers = [
        [0.08, 12, 24],
        [0.18, 9, 18],
        [0.25, 14, 28],
        [0.37, 10, 20],
      ];
      towers.forEach(([ratio, w, h]) => {
        const tx = Math.floor(vw * ratio);
        const ty = baseCastleY - h;
        ctx.fillStyle = "#06160f";
        ctx.fillRect(tx, ty, w, h);
        // Pointy Gothic turret roof
        ctx.fillRect(tx + 2, ty - 4, w - 4, 4);
        ctx.fillRect(tx + Math.floor(w / 2), ty - 8, 1, 4);
        // Glowing emerald castle windows
        ctx.fillStyle = "#10b981";
        ctx.fillRect(tx + Math.floor(w / 2) - 1, ty + 5, 2, 3);
        ctx.fillRect(tx + Math.floor(w / 2) - 1, ty + 12, 2, 3);
      });

      // Doctor Doom Silhouette on rocky cliff (Right-Center)
      const dx = Math.floor(vw * 0.72);
      const dy = Math.floor(vh * 0.82);
      const cloakWave = Math.round(Math.sin(t * 4.5) * 1.5);

      // Cliff ledge
      ctx.fillStyle = "#040f0a";
      ctx.fillRect(dx - 12, dy, 28, vh - dy);
      ctx.fillStyle = "#10b981";
      ctx.fillRect(dx - 12, dy, 28, 1);

      // Billowing dark green hooded cloak
      ctx.fillStyle = "#064e3b";
      ctx.fillRect(dx - 5, dy - 11, 11, 11);
      ctx.fillRect(dx - 9, dy - 9 + Math.min(0, cloakWave), 5, 9);
      ctx.fillRect(dx - 12, dy - 6 + cloakWave, 4, 6);
      // Armored silver tunic & belt
      ctx.fillStyle = "#64748b";
      ctx.fillRect(dx - 2, dy - 10, 6, 6);
      ctx.fillStyle = "#047857";
      ctx.fillRect(dx - 2, dy - 5, 6, 2);
      // Gold clasp medallions
      ctx.fillStyle = "#facc15";
      ctx.fillRect(dx - 2, dy - 10, 1, 1);
      ctx.fillRect(dx + 3, dy - 10, 1, 1);
      // Green hood + metallic Doom iron mask
      ctx.fillStyle = "#065f46";
      ctx.fillRect(dx - 1, dy - 16, 6, 6);
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(dx, dy - 15, 4, 4);
      // Glowing emerald eyes
      ctx.fillStyle = "#6ee7b7";
      ctx.fillRect(dx + 1, dy - 14, 1, 1);
      ctx.fillRect(dx + 3, dy - 14, 1, 1);

      // Raised hand casting green arcane energy orb
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(dx - 5, dy - 10, 3, 2);
      const orbPulse = Math.floor(Math.sin(t * 6) * 1);
      ctx.fillStyle = "#34d399";
      ctx.fillRect(dx - 8, dy - 12, 3 + orbPulse, 3 + orbPulse);
      ctx.fillStyle = "#ecfdf5";
      ctx.fillRect(dx - 7, dy - 11, 1, 1);

      // Floating emerald arcane sparks
      for (let i = 0; i < 24; i++) {
        const prog = (t * 0.4 + hash01(i * 4.9)) % 1;
        const sx = Math.floor(hash01(i * 11.7) * vw);
        const sy = Math.floor(vh - prog * vh);
        ctx.fillStyle = `rgba(52, 211, 153, ${(1 - prog).toFixed(2)})`;
        ctx.fillRect(sx, sy, 1, 1);
      }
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
    // 5. BROWN THEME: Wild West Cowboy Sunset, Desert Mesas, Cacti & Tumbleweed
    // -----------------------------------------------------------------------
    const drawWildWestCowboy = (t: number) => {
      // Dramatic warm Western sunset sky
      ctx.fillStyle = "#23120a";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#5c2410";
      ctx.fillRect(0, Math.floor(vh * 0.2), vw, Math.ceil(vh * 0.8));
      ctx.fillStyle = "#9a3412";
      ctx.fillRect(0, Math.floor(vh * 0.4), vw, Math.ceil(vh * 0.6));
      ctx.fillStyle = "#d97706";
      ctx.fillRect(0, Math.floor(vh * 0.58), vw, Math.ceil(vh * 0.42));

      // Huge glowing desert setting sun
      const sx = Math.floor(vw * 0.36);
      const sy = Math.floor(vh * 0.58);
      for (let py = sy - 11; py <= sy + 11; py++) {
        for (let px = sx - 11; px <= sx + 11; px++) {
          const d = Math.hypot(px - sx, py - sy);
          if (d <= 9) {
            ctx.fillStyle = py % 2 === 0 ? "#fef08a" : "#fbbf24";
            ctx.fillRect(px, py, 1, 1);
          } else if (d <= 11.5) {
            ctx.fillStyle = "rgba(251, 191, 36, 0.32)";
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      // Flat-topped Wild West red desert mesas
      const mesaY = Math.floor(vh * 0.72);
      ctx.fillStyle = "#451a03";
      ctx.fillRect(Math.floor(vw * 0.04), mesaY - 12, Math.floor(vw * 0.22), 14);
      ctx.fillRect(Math.floor(vw * 0.08), mesaY - 16, Math.floor(vw * 0.14), 5);
      ctx.fillRect(Math.floor(vw * 0.52), mesaY - 9, Math.floor(vw * 0.24), 11);
      ctx.fillRect(Math.floor(vw * 0.57), mesaY - 13, Math.floor(vw * 0.13), 5);

      // Desert ground horizon
      const groundY = Math.floor(vh * 0.82);
      ctx.fillStyle = "#1c0e07";
      ctx.fillRect(0, groundY, vw, vh - groundY);

      // Saguaro cacti silhouettes
      const drawCactus = (cx: number, ch: number) => {
        ctx.fillStyle = "#140a05";
        ctx.fillRect(cx, groundY - ch, 2, ch);
        ctx.fillRect(cx - 3, groundY - Math.floor(ch * 0.65), 3, 2);
        ctx.fillRect(cx - 3, groundY - Math.floor(ch * 0.85), 2, Math.floor(ch * 0.25));
        ctx.fillRect(cx + 2, groundY - Math.floor(ch * 0.5), 3, 2);
        ctx.fillRect(cx + 3, groundY - Math.floor(ch * 0.72), 2, Math.floor(ch * 0.26));
      };
      drawCactus(Math.floor(vw * 0.14), 13);
      drawCactus(Math.floor(vw * 0.88), 11);

      // Rolling pixel tumbleweed blowing across desert floor
      const twX = Math.floor(((t * 14) % (vw + 16)) - 8);
      const twBounce = Math.abs(Math.sin(t * 7)) * 2.5;
      const twY = Math.floor(groundY - 3 - twBounce);
      ctx.fillStyle = "#78350f";
      ctx.fillRect(twX - 1, twY - 1, 3, 3);
      ctx.fillStyle = "#451a03";
      ctx.fillRect(twX, twY, 1, 1);

      // Lone Cowboy Silhouette on the right-center with fluttering poncho & wide hat
      const kx = Math.floor(vw * 0.7);
      const ky = groundY;
      const ponchoFlutter = Math.round(Math.sin(t * 5) * 1.2);

      // Boots & legs
      ctx.fillStyle = "#0f0704";
      ctx.fillRect(kx - 2, ky - 5, 2, 5);
      ctx.fillRect(kx + 1, ky - 5, 2, 5);
      // Poncho / duster coat
      ctx.fillStyle = "#29140a";
      ctx.fillRect(kx - 4, ky - 11, 9, 6);
      ctx.fillRect(kx - 6, ky - 9 + Math.min(0, ponchoFlutter), 3, 5);
      // Red/amber cowboy bandana
      ctx.fillStyle = "#ea580c";
      ctx.fillRect(kx - 2, ky - 11, 5, 2);
      // Head
      ctx.fillStyle = "#0f0704";
      ctx.fillRect(kx - 1, ky - 14, 3, 3);
      // Iconic wide-brimmed Cowboy Hat
      ctx.fillStyle = "#1c0e07";
      ctx.fillRect(kx - 5, ky - 15, 11, 1);
      ctx.fillRect(kx - 3, ky - 17, 7, 2);
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(kx - 3, ky - 16, 7, 1);

      // Warm desert dust particles drifting right
      for (let i = 0; i < 18; i++) {
        const px = Math.floor((hash01(i * 7.3) * vw + t * (8 + (i % 4) * 3)) % vw);
        const py = Math.floor(vh * 0.45 + hash01(i * 3.1) * vh * 0.4);
        ctx.fillStyle = "rgba(253, 230, 138, 0.35)";
        ctx.fillRect(px, py, 1, 1);
      }
    };

    // -----------------------------------------------------------------------
    // 6. PINK THEME: Japanese Samurai under Sakura Full Moon & Torii Gate
    // -----------------------------------------------------------------------
    const drawSamuraiSakura = (t: number) => {
      ctx.fillStyle = "#160714";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#2b0f27";
      ctx.fillRect(0, Math.floor(vh * 0.34), vw, Math.ceil(vh * 0.66));
      ctx.fillStyle = "#4a1540";
      ctx.fillRect(0, Math.floor(vh * 0.66), vw, Math.ceil(vh * 0.34));

      // Glowing pale-pink full moon
      const mx = Math.floor(vw * 0.46);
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

      // Ground
      const gy = Math.floor(vh * 0.82);
      ctx.fillStyle = "#120610";
      ctx.fillRect(0, gy, vw, vh - gy);

      // Japanese Torii Gate silhouette on left-center
      const gx = Math.floor(vw * 0.34);
      ctx.fillStyle = "#1a0616";
      ctx.fillRect(gx - 6, gy - 14, 2, 14);
      ctx.fillRect(gx + 5, gy - 14, 2, 14);
      ctx.fillRect(gx - 9, gy - 11, 19, 2);
      ctx.fillStyle = "#ec4899";
      ctx.fillRect(gx - 11, gy - 15, 23, 2);
      ctx.fillRect(gx - 12, gy - 16, 3, 1);
      ctx.fillRect(gx + 10, gy - 16, 3, 1);
      ctx.fillStyle = "#1a0616";
      ctx.fillRect(gx - 10, gy - 14, 21, 1);
      ctx.fillRect(gx, gy - 13, 1, 3);

      // Blossoming pixel Sakura tree branch on left
      ctx.fillStyle = "#1a0616";
      ctx.fillRect(0, Math.floor(vh * 0.2), 18, 2);
      ctx.fillRect(14, Math.floor(vh * 0.22), 8, 2);
      const blossoms = [
        [3, 0.14, 9, 5],
        [11, 0.17, 10, 5],
        [19, 0.2, 8, 4],
      ];
      blossoms.forEach(([bx, by, bw, bh]) => {
        ctx.fillStyle = "#f472b6";
        ctx.fillRect(bx, Math.floor(vh * by), bw, bh);
        ctx.fillStyle = "#fbcfe8";
        ctx.fillRect(bx + 2, Math.floor(vh * by) + 1, bw - 4, 2);
      });

      // Pixel Japanese Samurai / Ronin Silhouette on right with Katana & Fluttering Headband
      const sx = Math.floor(vw * 0.72);
      const sy = gy;
      const sashWave = Math.round(Math.sin(t * 5.5) * 1.4);

      // Wide hakama pants / stance
      ctx.fillStyle = "#0e040d";
      ctx.fillRect(sx - 4, sy - 5, 3, 5);
      ctx.fillRect(sx + 1, sy - 5, 3, 5);
      // Samurai armor / haori jacket
      ctx.fillStyle = "#1f081b";
      ctx.fillRect(sx - 4, sy - 11, 8, 6);
      // Pink obi sash
      ctx.fillStyle = "#f472b6";
      ctx.fillRect(sx - 4, sy - 6, 8, 1);
      // Diagonal glowing katana blade held across hip
      ctx.fillStyle = "#f8fafc";
      for (let k = 0; k < 10; k++) {
        ctx.fillRect(sx - 9 + k, sy - 4 - Math.floor(k * 0.5), 1, 1);
      }
      ctx.fillStyle = "#f472b6";
      ctx.fillRect(sx + 1, sy - 9, 2, 1); // hilt guard
      // Head + iconic wide straw kasa / samurai kabuto helmet
      ctx.fillStyle = "#0e040d";
      ctx.fillRect(sx - 2, sy - 14, 4, 3);
      ctx.fillStyle = "#2b0f27";
      ctx.fillRect(sx - 6, sy - 15, 12, 2);
      ctx.fillRect(sx - 4, sy - 17, 8, 2);
      ctx.fillStyle = "#f472b6";
      ctx.fillRect(sx - 1, sy - 18, 2, 1); // kabuto crest
      // Fluttering headband ribbon in the wind
      ctx.fillStyle = "#f472b6";
      ctx.fillRect(sx + 3, sy - 14 + Math.min(0, sashWave), 4, 1);
      ctx.fillRect(sx + 6, sy - 13 + sashWave, 3, 1);

      // Falling pink sakura petals drifting across the sky
      for (let i = 0; i < 36; i++) {
        const spdY = 6 + hash01(i * 3.7) * 8;
        const spdX = 4 + hash01(i * 8.1) * 6;
        const py = (hash01(i * 5.1) * vh + t * spdY) % vh;
        const px =
          (hash01(i * 11.9) * vw + t * spdX + Math.sin(t * 2 + i) * 4) % vw;
        ctx.fillStyle = i % 2 === 0 ? "#f9a8d4" : "#f472b6";
        ctx.fillRect(Math.floor(px), Math.floor(py), 2, 1);
      }
    };

    // -----------------------------------------------------------------------
    // 7. YELLOW THEME: Breaking Bad — New Mexico Desert, Iconic RV, Mr. White & Jesse
    // -----------------------------------------------------------------------
    const drawBreakingBad = (t: number) => {
      // Iconic golden-yellow Albuquerque desert sky
      ctx.fillStyle = "#422006";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#854d0e";
      ctx.fillRect(0, Math.floor(vh * 0.2), vw, Math.ceil(vh * 0.8));
      ctx.fillStyle = "#ca8a04";
      ctx.fillRect(0, Math.floor(vh * 0.42), vw, Math.ceil(vh * 0.58));
      ctx.fillStyle = "#eab308";
      ctx.fillRect(0, Math.floor(vh * 0.62), vw, Math.ceil(vh * 0.38));

      // Blazing desert sun
      const sunX = Math.floor(vw * 0.82);
      const sunY = Math.floor(vh * 0.25);
      for (let py = sunY - 8; py <= sunY + 8; py++) {
        for (let px = sunX - 8; px <= sunX + 8; px++) {
          const d = Math.hypot(px - sunX, py - sunY);
          if (d <= 6) {
            ctx.fillStyle = "#fef9c3";
            ctx.fillRect(px, py, 1, 1);
          } else if (d <= 8.5) {
            ctx.fillStyle = "rgba(254, 249, 195, 0.35)";
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      // Distant New Mexico desert mesas
      const groundY = Math.floor(vh * 0.8);
      ctx.fillStyle = "#713f12";
      ctx.fillRect(Math.floor(vw * 0.04), groundY - 12, Math.floor(vw * 0.24), 12);
      ctx.fillRect(Math.floor(vw * 0.09), groundY - 16, Math.floor(vw * 0.14), 4);
      ctx.fillRect(Math.floor(vw * 0.68), groundY - 9, Math.floor(vw * 0.26), 9);

      // Desert sand floor
      ctx.fillStyle = "#a16207";
      ctx.fillRect(0, groundY, vw, vh - groundY);
      ctx.fillStyle = "#713f12";
      ctx.fillRect(0, groundY, vw, 1);

      // Iconic Breaking Bad RV (Fleetwood Bounder) on the left-center
      const rvX = Math.floor(vw * 0.16);
      const rvY = groundY;
      // RV shadow
      ctx.fillStyle = "rgba(28, 25, 23, 0.45)";
      ctx.fillRect(rvX - 1, rvY, 34, 2);
      // RV body (cream/beige)
      ctx.fillStyle = "#fef3c7";
      ctx.fillRect(rvX, rvY - 14, 30, 12);
      // Front cab nose
      ctx.fillRect(rvX + 30, rvY - 9, 3, 7);
      // Iconic retro brown & orange horizontal stripes
      ctx.fillStyle = "#92400e";
      ctx.fillRect(rvX, rvY - 7, 32, 2);
      ctx.fillStyle = "#d97706";
      ctx.fillRect(rvX, rvY - 5, 32, 1);
      // Windows & windshield
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(rvX + 3, rvY - 12, 7, 4);
      ctx.fillRect(rvX + 13, rvY - 12, 8, 4);
      ctx.fillRect(rvX + 24, rvY - 12, 6, 4);
      // Roof AC unit / chimney vent
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(rvX + 8, rvY - 16, 5, 2);
      ctx.fillRect(rvX + 18, rvY - 16, 2, 2);
      // Wheels
      ctx.fillStyle = "#171717";
      ctx.fillRect(rvX + 4, rvY - 3, 5, 4);
      ctx.fillRect(rvX + 23, rvY - 3, 5, 4);
      ctx.fillStyle = "#a3a3a3";
      ctx.fillRect(rvX + 6, rvY - 2, 1, 2);
      ctx.fillRect(rvX + 25, rvY - 2, 1, 2);

      // Animated pale-blue/white chemical smoke puffs rising from the RV roof!
      for (let i = 0; i < 9; i++) {
        const prog = (t * 0.45 + i * 0.11) % 1;
        const smX = Math.floor(rvX + 18 + Math.sin(t * 2 + i * 1.5) * (2 + prog * 7));
        const smY = Math.floor(rvY - 17 - prog * 22);
        const sz = 2 + Math.floor(prog * 3);
        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(125, 211, 252, ${((1 - prog) * 0.55).toFixed(2)})`
            : `rgba(254, 249, 195, ${((1 - prog) * 0.65).toFixed(2)})`;
        ctx.fillRect(smX, smY, sz, sz);
      }

      // Helper to draw a character in the iconic Yellow Hazmat Suit
      const drawHazmatChar = (
        cx: number,
        cy: number,
        isWalt: boolean,
        bob: number,
      ) => {
        const y = cy + bob;
        // Boots
        ctx.fillStyle = "#1c1917";
        ctx.fillRect(cx - 2, cy - 2, 2, 2);
        ctx.fillRect(cx + 1, cy - 2, 2, 2);
        // Yellow hazmat suit legs & torso
        ctx.fillStyle = "#facc15";
        ctx.fillRect(cx - 2, y - 5, 2, 3);
        ctx.fillRect(cx + 1, y - 5, 2, 3);
        ctx.fillRect(cx - 3, y - 11, 7, 6);
        // Suit zipper & shading
        ctx.fillStyle = "#ca8a04";
        ctx.fillRect(cx, y - 11, 1, 6);
        // Blue nitrile gloves
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(cx - 4, y - 7, 1, 2);
        ctx.fillRect(cx + 4, y - 7, 1, 2);
        // Head + yellow hazmat hood / face
        ctx.fillStyle = "#fde047";
        ctx.fillRect(cx - 2, y - 16, 5, 5);
        ctx.fillStyle = "#fed7aa";
        ctx.fillRect(cx - 1, y - 15, 3, 4);
        if (isWalt) {
          // Mr. White: bald top, glasses & goatee
          ctx.fillStyle = "#1c1917";
          ctx.fillRect(cx - 1, y - 14, 3, 1); // glasses
          ctx.fillStyle = "#78350f";
          ctx.fillRect(cx, y - 12, 1, 1); // goatee
        } else {
          // Jesse: dark beanie/hair + respirator mask
          ctx.fillStyle = "#78350f";
          ctx.fillRect(cx - 1, y - 16, 3, 1);
          ctx.fillStyle = "#334155";
          ctx.fillRect(cx - 1, y - 13, 3, 2); // gas mask
        }
      };

      // Mr. White & Jesse standing in the desert next to the RV
      const waltBob = Math.floor(Math.sin(t * 2.4) * 0.5);
      const jesseBob = Math.floor(Math.sin(t * 2.4 + 1.5) * 0.5);
      drawHazmatChar(Math.floor(vw * 0.62), groundY, true, waltBob);
      drawHazmatChar(Math.floor(vw * 0.72), groundY, false, jesseBob);

      // Floating golden desert dust motes
      for (let i = 0; i < 18; i++) {
        const px = Math.floor((hash01(i * 6.7) * vw + t * (7 + (i % 3) * 3)) % vw);
        const py = Math.floor(vh * 0.35 + hash01(i * 4.1) * vh * 0.48);
        ctx.fillStyle = "rgba(254, 240, 138, 0.45)";
        ctx.fillRect(px, py, 1, 1);
      }
    };

    // -----------------------------------------------------------------------
    // 8. RED THEME: Spider-Man Swinging Over Crimson NYC Skyline
    // -----------------------------------------------------------------------
    const drawSpiderMan = (t: number) => {
      // Dramatic crimson-red Spider-Man twilight sky
      ctx.fillStyle = "#1a0509";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#3b0a14";
      ctx.fillRect(0, Math.floor(vh * 0.28), vw, Math.ceil(vh * 0.72));
      ctx.fillStyle = "#6b1121";
      ctx.fillRect(0, Math.floor(vh * 0.58), vw, Math.ceil(vh * 0.42));

      // Subtle corner spider-web strands
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(0, 0, i * 8, 0, Math.PI / 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(vw, 0, i * 8, Math.PI / 2, Math.PI);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(20, 14);
      ctx.moveTo(0, 0);
      ctx.lineTo(12, 22);
      ctx.moveTo(vw, 0);
      ctx.lineTo(vw - 20, 14);
      ctx.moveTo(vw, 0);
      ctx.lineTo(vw - 12, 22);
      ctx.stroke();

      // Glowing crimson moon behind NYC skyline
      const moonX = Math.floor(vw * 0.76);
      const moonY = Math.floor(vh * 0.3);
      for (let py = moonY - 9; py <= moonY + 9; py++) {
        for (let px = moonX - 9; px <= moonX + 9; px++) {
          const d = Math.hypot(px - moonX, py - moonY);
          if (d <= 7) {
            ctx.fillStyle = "#fecdd3";
            ctx.fillRect(px, py, 1, 1);
          } else if (d <= 9.5) {
            ctx.fillStyle = "rgba(244, 63, 94, 0.35)";
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }

      // New York City Skyline + Empire State spire
      let bx = 0;
      let idx = 0;
      while (bx < vw) {
        const bw = 9 + Math.floor(hash01(idx * 5.3) * 10);
        const isEmpire = idx === 4;
        const bh = isEmpire
          ? Math.floor(vh * 0.56)
          : Math.floor(vh * (0.22 + hash01(idx * 9.7) * 0.28));
        const topY = vh - bh;
        ctx.fillStyle = "#140408";
        ctx.fillRect(bx, topY, bw, bh);
        ctx.fillStyle = "#4c0519";
        ctx.fillRect(bx, topY, bw, 1);

        if (isEmpire) {
          const mid = bx + Math.floor(bw / 2);
          ctx.fillStyle = "#140408";
          ctx.fillRect(mid - 2, topY - 4, 5, 4);
          ctx.fillRect(mid, topY - 10, 1, 6);
          ctx.fillStyle = "#ef4444";
          ctx.fillRect(mid, topY - 11, 1, 1);
        }

        // Lit NYC apartment windows
        for (let wy = 3; wy < bh - 2; wy += 4) {
          for (let wx = 2; wx < bw - 2; wx += 3) {
            const wr = hash01(idx * 23 + wx * 11 + wy * 5);
            if (wr > 0.62) {
              ctx.fillStyle =
                wr > 0.78
                  ? "rgba(254, 240, 138, 0.78)"
                  : "rgba(248, 113, 113, 0.45)";
              ctx.fillRect(bx + wx, topY + wy, 1, 2);
            }
          }
        }
        bx += bw - 1;
        idx++;
      }

      // Web-Swinging Pixel Spider-Man! (smooth pendulum swing across the skyline)
      const anchorX = Math.floor(vw * 0.52);
      const anchorY = 0;
      const swingAngle = Math.sin(t * 2.1) * 0.68;
      const ropeLen = Math.floor(vh * 0.48);
      const spX = Math.round(anchorX + Math.sin(swingAngle) * ropeLen);
      const spY = Math.round(anchorY + Math.cos(swingAngle) * ropeLen);

      // Crisp white spider-web strand from top to Spider-Man's raised hand
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(anchorX, anchorY);
      ctx.lineTo(spX, spY - 4);
      ctx.stroke();

      // Pixel Spider-Man in red & blue suit
      // Blue legs bent mid-swing
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(spX - 3, spY + 2, 2, 3);
      ctx.fillRect(spX + 1, spY + 1, 3, 2);
      // Red boots
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(spX - 4, spY + 4, 2, 2);
      ctx.fillRect(spX + 3, spY + 2, 2, 2);
      // Red & blue torso
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(spX - 2, spY - 3, 5, 5);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(spX - 1, spY - 3, 3, 4);
      // Raised arm holding web line
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(spX - 1, spY - 5, 2, 2);
      // Iconic Red Mask + Glowing White Spider-Man Eyes
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(spX - 2, spY - 7, 5, 4);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(spX - 1, spY - 6, 1, 1);
      ctx.fillRect(spX + 1, spY - 6, 1, 1);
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
          drawMarioBros(t);
          break;
        case "green":
          drawDoctorDoom(t);
          break;
        case "blue":
          drawSpaceEarth(t);
          break;
        case "brown":
          drawWildWestCowboy(t);
          break;
        case "pink":
          drawSamuraiSakura(t);
          break;
        case "yellow":
          drawBreakingBad(t);
          break;
        case "red":
          drawSpiderMan(t);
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
