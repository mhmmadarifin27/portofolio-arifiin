"use client";

import React, { useEffect, useRef } from "react";

interface AnimatedBannerProps {
  /**
   * Optional custom animated media path inside /public (e.g. "/images/banner.mp4" or "/images/banner.gif").
   * When omitted, renders the built-in animated pixel-art Space & Earth canvas banner.
   */
  mediaSrc?: string;
  className?: string;
}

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
    let cw = 0;
    let ch = 0;
    let vw = 0;
    let vh = 0;
    let rafId = 0;

    interface Star {
      x: number;
      y: number;
      phase: number;
      speed: number;
      bright: boolean;
    }

    let stars: Star[] = [];

    const initStars = (w: number, h: number) => {
      const count = Math.max(36, Math.floor((w * h) / 210));
      stars = Array.from({ length: count }, (_, i) => {
        // Deterministic pseudo-random scatter
        const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
        const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
        const s3 = Math.sin(i * 419.2 + 71.9) * 43758.5453;
        const rx = s1 - Math.floor(s1);
        const ry = s2 - Math.floor(s2);
        const rp = s3 - Math.floor(s3);
        return {
          x: Math.floor(rx * w),
          y: Math.floor(ry * h * 0.72),
          phase: rp * Math.PI * 2,
          speed: 1.2 + rp * 2.4,
          bright: i % 9 === 0,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cw = Math.max(1, Math.floor(rect.width));
      ch = Math.max(1, Math.floor(rect.height));
      vw = Math.max(40, Math.ceil(cw / pixelScale));
      vh = Math.max(24, Math.ceil(ch / pixelScale));

      canvas.width = vw;
      canvas.height = vh;
      ctx.imageSmoothingEnabled = false;
      initStars(vw, vh);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const drawSatellite = (
      sx: number,
      sy: number,
      blink: boolean,
    ) => {
      const x = Math.round(sx);
      const y = Math.round(sy);

      // Left solar panel
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(x - 8, y, 6, 4);
      ctx.fillStyle = "#60a5fa";
      ctx.fillRect(x - 7, y + 1, 2, 2);
      ctx.fillRect(x - 4, y + 1, 1, 2);

      // Connector struts
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(x - 2, y + 1, 2, 1);
      ctx.fillRect(x + 4, y + 1, 2, 1);

      // Core body
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(x, y - 1, 4, 5);
      ctx.fillStyle = "#64748b";
      ctx.fillRect(x + 1, y, 2, 3);

      // Antenna + blinking beacon
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(x + 2, y - 3, 1, 2);
      ctx.fillStyle = blink ? "#fbe400" : "#38bdf8";
      ctx.fillRect(x + 2, y - 4, 1, 1);

      // Right solar panel
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(x + 6, y - 1, 6, 4);
      ctx.fillStyle = "#60a5fa";
      ctx.fillRect(x + 7, y, 2, 2);
      ctx.fillRect(x + 10, y, 1, 2);
    };

    const startTime = performance.now();

    const draw = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - startTime) / 1000;

      // 1. Deep space sky gradient bands
      ctx.fillStyle = "#06080f";
      ctx.fillRect(0, 0, vw, vh);
      ctx.fillStyle = "#0a0f1d";
      ctx.fillRect(0, Math.floor(vh * 0.35), vw, Math.ceil(vh * 0.65));

      // 2. Twinkling pixel stars
      for (const star of stars) {
        const twinkle = Math.sin(t * star.speed + star.phase) * 0.5 + 0.5;
        if (twinkle < 0.2) continue;

        if (star.bright && twinkle > 0.72) {
          ctx.fillStyle = "rgba(248, 250, 252, 0.95)";
          ctx.fillRect(star.x, star.y, 1, 1);
          ctx.fillStyle = "rgba(147, 197, 253, 0.45)";
          ctx.fillRect(star.x - 1, star.y, 1, 1);
          ctx.fillRect(star.x + 1, star.y, 1, 1);
          ctx.fillRect(star.x, star.y - 1, 1, 1);
          ctx.fillRect(star.x, star.y + 1, 1, 1);
        } else {
          ctx.fillStyle = `rgba(226, 232, 240, ${(0.25 + twinkle * 0.7).toFixed(2)})`;
          ctx.fillRect(star.x, star.y, 1, 1);
        }
      }

      // 3. Occasional pixel shooting star
      const shootCycle = t % 5.2;
      if (!prefersReducedMotion && shootCycle < 0.85) {
        const progress = shootCycle / 0.85;
        const sx = Math.floor(vw * 0.15 + progress * vw * 0.55);
        const sy = Math.floor(vh * 0.08 + progress * vh * 0.22);
        for (let trail = 0; trail < 8; trail++) {
          const alpha = (1 - trail / 8) * (1 - progress * 0.6);
          ctx.fillStyle = `rgba(251, 228, 0, ${alpha.toFixed(2)})`;
          ctx.fillRect(sx - trail * 2, sy - Math.floor(trail * 0.7), 2, 1);
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(sx, sy, 2, 1);
      }

      // 4. Curved Pixel-Art Earth Horizon (scrolling continents + drifting clouds)
      const cx = vw * 0.5;
      const radius = Math.max(vw * 0.92, vh * 3.1);
      const cy = vh * 0.42 + radius;

      const landDrift = t * 4.5;
      const cloudDrift = t * 9.5;

      const startY = Math.max(0, Math.floor(cy - radius - 4));
      for (let py = startY; py < vh; py++) {
        const dy = py - cy;
        for (let px = 0; px < vw; px++) {
          const dx = px - cx;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Outer atmosphere glow rim
          if (dist > radius && dist <= radius + 3.2) {
            if (dist <= radius + 1.2) {
              ctx.fillStyle = "#93c5fd";
            } else if (dist <= radius + 2.2) {
              ctx.fillStyle = "rgba(56, 189, 248, 0.72)";
            } else {
              ctx.fillStyle = "rgba(37, 99, 235, 0.35)";
            }
            ctx.fillRect(px, py, 1, 1);
            continue;
          }

          if (dist > radius) continue;

          // Depth inside horizon (0 at top rim -> higher downward)
          const depth = radius - dist;

          // Smooth scrolling continent noise in curved planet coordinates
          const lx = (px + landDrift) * 0.055;
          const ly = py * 0.075;
          const landVal =
            Math.sin(lx) * Math.cos(ly * 0.9) +
            0.55 * Math.sin(lx * 1.9 + 1.4) * Math.sin(ly * 1.5 - 0.8) +
            0.3 * Math.cos(lx * 0.7 - ly * 1.2);

          // Smooth faster-drifting cloud bands
          const clx = (px + cloudDrift) * 0.068;
          const cly = py * 0.14;
          const cloudVal =
            Math.sin(clx + Math.sin(cly) * 0.9) * Math.cos(cly * 1.25) +
            0.45 * Math.sin(clx * 2.1 - 0.6);

          if (cloudVal > 0.72) {
            ctx.fillStyle = cloudVal > 0.95 ? "#ffffff" : "#e2e8f0";
          } else if (cloudVal > 0.62 && py > startY + 3) {
            ctx.fillStyle = "#cbd5e1";
          } else if (landVal > 0.28) {
            if (landVal > 0.78) {
              ctx.fillStyle = "#22c55e";
            } else if (landVal > 0.5) {
              ctx.fillStyle = "#16a34a";
            } else {
              ctx.fillStyle = "#15803d";
            }
          } else {
            // Ocean shading by depth
            if (depth < 5) {
              ctx.fillStyle = "#3b82f6";
            } else if (depth < 18) {
              ctx.fillStyle = "#2563eb";
            } else if (depth < 34) {
              ctx.fillStyle = "#1d4ed8";
            } else {
              ctx.fillStyle = "#1e3a8a";
            }
          }

          ctx.fillRect(px, py, 1, 1);
        }
      }

      // 5. Orbiting Pixel Satellite gliding gently across the sky
      const satX = ((t * 5.2 + vw * 0.35) % (vw + 28)) - 14;
      const satArc = Math.sin((satX / vw) * Math.PI) * 5;
      const satY = Math.max(6, Math.floor(vh * 0.22 - satArc));
      const blink = Math.floor(t * 2.2) % 2 === 0;
      drawSatellite(satX, satY, blink);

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
    <div className={`relative overflow-hidden bg-[#06080f] ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
        style={{ imageRendering: "pixelated" }}
      />
      {/* Subtle bottom vignette fade for smooth edge integration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/35 to-transparent"
      />
    </div>
  );
};

export default AnimatedBanner;
