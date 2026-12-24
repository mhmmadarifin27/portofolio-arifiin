"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/common/stores/theme";

const ThemePatternBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = false;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let disposed = false;

    // Shared particle arrays for themes that use particles
    interface NodePt {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      phase: number;
      rot: number;
      vrot: number;
    }

    let nodes: NodePt[] = [];
    let matrixDrops: number[] = [];

    const initParticles = (w: number, h: number) => {
      const count = theme === "blue" ? 44 : theme === "pink" ? 36 : 48;
      nodes = Array.from({ length: count }, (_, i) => {
        const s1 = Math.sin(i * 127.1 + 31.7) * 43758.5453;
        const s2 = Math.sin(i * 269.5 + 83.3) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);
        return {
          x: r1 * w,
          y: r2 * h,
          vx: (r1 - 0.5) * 0.45,
          vy:
            theme === "brown"
              ? -(0.25 + r2 * 0.55)
              : theme === "pink"
                ? 0.55 + r2 * 0.85
                : (r2 - 0.5) * 0.45,
          size:
            theme === "pink"
              ? 4 + r1 * 5
              : theme === "brown"
                ? 2 + r1 * 4
                : 1.5 + r1 * 2,
          phase: r2 * Math.PI * 2,
          rot: r1 * Math.PI * 2,
          vrot: (r2 - 0.5) * 0.03,
        };
      });

      const cols = Math.ceil(w / 18);
      matrixDrops = Array.from({ length: cols }, (_, i) => {
        const s = Math.sin(i * 78.233) * 43758.5453;
        return (s - Math.floor(s)) * h;
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth || document.documentElement.clientWidth;
      height = window.innerHeight || document.documentElement.clientHeight;
      if (width < 1 || height < 1) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(width, height);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const startTime = performance.now();

    const draw = (now: number) => {
      rafId = 0;
      if (disposed) return;
      if (width < 1 || height < 1) resize();
      const t = prefersReducedMotion ? 0 : (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      if (theme === "dark") {
        // 1. Hitam: Falling Matrix Dot Wave (subtle gold/emerald)
        const gap = 16;
        const cols = Math.ceil(width / gap) + 1;
        const rows = Math.ceil(height / gap) + 1;
        for (let row = 0; row < rows; row++) {
          const y = row * gap;
          for (let col = 0; col < cols; col++) {
            const x = col * gap;
            const bend = Math.sin(x * 0.022) * 2.1;
            const wave = Math.sin(y * 0.028 - t * 1.6 + bend) * 0.5 + 0.5;
            const colMask = 0.25 + 0.75 * (Math.sin(x * 0.044) * 0.5 + 0.5);
            const alpha = Math.pow(wave, 2.4) * colMask * 0.48;
            if (alpha < 0.03) continue;
            ctx.fillStyle = `rgba(251, 228, 0, ${alpha.toFixed(3)})`;
            ctx.fillRect(x, y, 2.2, 2.2);
          }
        }
      } else if (theme === "light") {
        // 2. Putih: Architectural Blueprint Grid + pulsing intersections
        const grid = 32;
        ctx.strokeStyle = "rgba(23, 23, 23, 0.055)";
        ctx.lineWidth = 1;
        for (let x = 0; x < width; x += grid) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += grid) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += grid) {
          for (let x = 0; x < width; x += grid) {
            const pulse =
              Math.sin(x * 0.02 + y * 0.02 - t * 1.6) * 0.5 + 0.5;
            if (pulse < 0.65) continue;
            ctx.fillStyle = `rgba(217, 119, 6, ${((pulse - 0.65) * 0.7).toFixed(3)})`;
            ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
          }
        }
      } else if (theme === "green") {
        // 3. Hijau: Cyber Matrix Digital Rain
        const colStep = 18;
        for (let i = 0; i < matrixDrops.length; i++) {
          const x = i * colStep;
          if (!prefersReducedMotion) {
            matrixDrops[i] = (matrixDrops[i] + 1.8 + (i % 3) * 0.6) % (height + 120);
          }
          const headY = matrixDrops[i];
          for (let k = 0; k < 8; k++) {
            const y = headY - k * 10;
            if (y < 0 || y > height) continue;
            const alpha = (1 - k / 8) * 0.55;
            ctx.fillStyle =
              k === 0
                ? `rgba(110, 231, 183, ${alpha.toFixed(2)})`
                : `rgba(16, 185, 129, ${alpha.toFixed(2)})`;
            ctx.fillRect(x, y, 2.5, 5);
          }
        }
      } else if (theme === "blue") {
        // 4. Biru: Floating Constellation Nodes
        for (const n of nodes) {
          if (!prefersReducedMotion) {
            n.x = (n.x + n.vx + width) % width;
            n.y = (n.y + n.vy + height) % height;
          }
        }
        ctx.lineWidth = 0.8;
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 130) {
              ctx.strokeStyle = `rgba(56, 189, 248, ${((1 - dist / 130) * 0.22).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
          const glow = 0.4 + 0.5 * (Math.sin(t * 2 + a.phase) * 0.5 + 0.5);
          ctx.fillStyle = `rgba(125, 211, 252, ${glow.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (theme === "brown") {
        // 5. Coklat: Rising Warm Bokeh Embers
        for (const n of nodes) {
          if (!prefersReducedMotion) {
            n.y += n.vy;
            n.x += Math.sin(t + n.phase) * 0.25;
            if (n.y < -20) n.y = height + 20;
          }
          const alpha = 0.16 + 0.28 * (Math.sin(t * 1.8 + n.phase) * 0.5 + 0.5);
          const grad = ctx.createRadialGradient(
            n.x,
            n.y,
            0,
            n.x,
            n.y,
            n.size * 3.5,
          );
          grad.addColorStop(0, `rgba(245, 158, 11, ${alpha.toFixed(2)})`);
          grad.addColorStop(1, "rgba(245, 158, 11, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (theme === "pink") {
        // 6. Pink: Falling Sakura Petals
        for (const n of nodes) {
          if (!prefersReducedMotion) {
            n.y += n.vy;
            n.x += Math.sin(t * 1.1 + n.phase) * 0.55;
            n.rot += n.vrot;
            if (n.y > height + 20) {
              n.y = -15;
              n.x = Math.random() * width;
            }
          }
          ctx.save();
          ctx.translate(n.x, n.y);
          ctx.rotate(n.rot);
          ctx.fillStyle = "rgba(244, 114, 182, 0.35)";
          ctx.beginPath();
          ctx.ellipse(0, 0, n.size, n.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (theme === "yellow") {
        // 7. Kuning (Breaking Bad): Rich Golden Chemistry Hexagons & Glow Motes
        for (const n of nodes) {
          if (!prefersReducedMotion) {
            n.y -= 0.4 + (n.size % 0.4);
            n.x += Math.sin(t * 0.9 + n.phase) * 0.4;
            n.rot += 0.009;
            if (n.y < -20) {
              n.y = height + 20;
              n.x = Math.random() * width;
            }
          }
          const alpha = 0.24 + 0.28 * (Math.sin(t * 1.6 + n.phase) * 0.5 + 0.5);
          ctx.save();
          ctx.translate(n.x, n.y);
          ctx.rotate(n.rot);
          ctx.strokeStyle =
            n.phase > 1.4
              ? `rgba(253, 224, 71, ${alpha.toFixed(2)})`
              : `rgba(56, 189, 248, ${(alpha * 0.75).toFixed(2)})`;
          ctx.lineWidth = 1.5;
          const r = 7 + n.size * 2.2;
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const ang = (s / 6) * Math.PI * 2;
            const hx = Math.cos(ang) * r;
            const hy = Math.sin(ang) * r;
            if (s === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.stroke();
          ctx.restore();
        }
      } else if (theme === "red") {
        // 8. Merah (Spider-Man): Crimson Web Nodes & Floating Sparks
        for (const n of nodes) {
          if (!prefersReducedMotion) {
            n.x = (n.x + n.vx * 1.2 + width) % width;
            n.y = (n.y + n.vy * 1.2 + height) % height;
          }
        }
        ctx.lineWidth = 0.9;
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 135) {
              ctx.strokeStyle = `rgba(239, 68, 68, ${((1 - dist / 135) * 0.26).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
          const glow = 0.4 + 0.5 * (Math.sin(t * 2.2 + a.phase) * 0.5 + 0.5);
          ctx.fillStyle =
            i % 4 === 0
              ? `rgba(255, 255, 255, ${(glow * 0.75).toFixed(2)})`
              : `rgba(239, 68, 68, ${glow.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!disposed && !prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onWake = () => {
      if (disposed) return;
      if (width < 1 || height < 1) resize();
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    window.addEventListener("pageshow", onWake);
    document.addEventListener("visibilitychange", onWake);

    rafId = requestAnimationFrame(draw);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pageshow", onWake);
      document.removeEventListener("visibilitychange", onWake);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
};

export default ThemePatternBackground;
