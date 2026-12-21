import { BannerSceneContext, hash01 } from "../types";

// 5. BROWN THEME: Pixel-Art Interstellar — Gargantua Black Hole & Endurance Ship
export function drawWildWestCowboy({
  ctx,
  vw,
  vh,
  t,
  prefersReducedMotion,
}: BannerSceneContext) {
  // Deep cosmic void
  ctx.fillStyle = "#060507";
  ctx.fillRect(0, 0, vw, vh);

  // Subtle distant stars
  for (let i = 0; i < 42; i++) {
    const sx = Math.floor(hash01(i * 17.3) * vw);
    const sy = Math.floor(hash01(i * 9.7) * vh);
    const tw = Math.sin(t * (1.2 + hash01(i) * 2) + i) * 0.5 + 0.5;
    if (tw < 0.25) continue;
    ctx.fillStyle =
      i % 3 === 0
        ? `rgba(253, 230, 138, ${(0.25 + tw * 0.65).toFixed(2)})`
        : `rgba(226, 232, 240, ${(0.2 + tw * 0.55).toFixed(2)})`;
    ctx.fillRect(sx, sy, 1, 1);
  }

  // Gargantua Black Hole centered on the right
  const bx = Math.floor(vw * 0.77);
  const by = Math.floor(vh * 0.42);
  const br = Math.max(14, Math.floor(vh * 0.44));

  // Warm ambient gravitational glow
  const halo = ctx.createRadialGradient(bx, by, br * 0.7, bx, by, br * 2.5);
  halo.addColorStop(0, "rgba(254, 243, 199, 0.92)");
  halo.addColorStop(0.28, "rgba(245, 158, 11, 0.58)");
  halo.addColorStop(0.6, "rgba(180, 83, 9, 0.22)");
  halo.addColorStop(1, "rgba(180, 83, 9, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, vw, vh);

  // Gravitationally lensed upper & lower luminous accretion arch
  const rInner = br;
  const rOuter = Math.floor(br * 1.42);
  for (let py = Math.max(0, by - rOuter); py < Math.min(vh, by + rOuter); py++) {
    for (let px = Math.max(0, bx - rOuter - 12); px < vw; px++) {
      const dx = px - bx;
      const dy = py - by;
      const dist = Math.hypot(dx * 0.92, dy);
      if (dist >= rInner && dist <= rOuter) {
        const band = (dist - rInner) / (rOuter - rInner);
        const swirl = Math.sin(
          Math.atan2(dy, dx) * 5 - (prefersReducedMotion ? 0 : t * 2.2) + dist * 0.3,
        );
        if (band < 0.14) {
          ctx.fillStyle = "#fffbeb";
        } else if (band < 0.48) {
          ctx.fillStyle = swirl > 0 ? "#fef3c7" : "#fde68a";
        } else if (band < 0.78) {
          ctx.fillStyle = swirl > 0 ? "#fbbf24" : "#d97706";
        } else {
          ctx.fillStyle = "rgba(180, 83, 9, 0.65)";
        }
        ctx.fillRect(px, py, 1, 1);
      }
    }
  }

  // Pitch-black Event Horizon + razor-thin photon ring
  for (let py = Math.max(0, by - br - 1); py < Math.min(vh, by + br + 1); py++) {
    for (let px = Math.max(0, bx - br - 1); px < vw; px++) {
      const dist = Math.hypot(px - bx, py - by);
      if (dist < br - 1) {
        ctx.fillStyle = "#040305";
        ctx.fillRect(px, py, 1, 1);
      } else if (dist <= br) {
        ctx.fillStyle = "#fef3c7";
        ctx.fillRect(px, py, 1, 1);
      }
    }
  }

  // Tilted glowing equatorial accretion disk slashing across the front
  const tilt = -0.32;
  const flow = prefersReducedMotion ? 0 : t * 10;
  for (let px = Math.floor(vw * 0.16); px < vw; px++) {
    const relX = px - bx;
    const centerY = by + 6 + relX * tilt;
    const halfThick = Math.max(2, Math.floor(7 - Math.abs(relX) * 0.04));
    for (let dy = -halfThick; dy <= halfThick; dy++) {
      const py = Math.floor(centerY + dy);
      if (py < 0 || py >= vh) continue;
      const norm = Math.abs(dy) / Math.max(1, halfThick);
      const streak = Math.sin((px + flow) * 0.22 + dy * 0.9);
      if (norm < 0.35) {
        ctx.fillStyle = streak > -0.2 ? "#fffbeb" : "#fef3c7";
      } else if (norm < 0.72) {
        ctx.fillStyle = streak > 0 ? "#fbbf24" : "#ea580c";
      } else {
        ctx.fillStyle = "rgba(180, 83, 9, 0.55)";
      }
      ctx.fillRect(px, py, 1, 1);
    }
  }

  // Tiny sunlit crescent planet floating left of Gargantua
  const plX = Math.floor(vw * 0.36);
  const plY = Math.floor(vh * 0.48);
  const plR = 3;
  for (let py = plY - plR; py <= plY + plR; py++) {
    for (let px = plX - plR; px <= plX + plR; px++) {
      const d = Math.hypot(px - plX, py - plY);
      if (d <= plR) {
        ctx.fillStyle = px - plX >= plR - 1.2 ? "#fef3c7" : "#18151b";
        ctx.fillRect(px, py, 1, 1);
      }
    }
  }

  // Rotating Endurance Ring Spacecraft on the left
  const ex = Math.floor(vw * 0.16);
  const ey = Math.floor(vh * 0.42);
  const shipR = Math.max(7, Math.floor(vh * 0.2));
  const rot = prefersReducedMotion ? 0.3 : t * 0.38;

  // Central hub & docking arms
  ctx.fillStyle = "#52525b";
  ctx.fillRect(ex - 2, ey - 1, 5, 3);
  ctx.fillStyle = "#e4e4e7";
  ctx.fillRect(ex - 1, ey - 1, 2, 2);

  // 12 rotating ring modules + cool-blue ion thruster glows
  for (let i = 0; i < 12; i++) {
    const a = rot + (i * Math.PI * 2) / 12;
    const mx = Math.round(ex + Math.cos(a) * shipR);
    const my = Math.round(ey + Math.sin(a) * shipR);
    ctx.fillStyle = "#27272a";
    ctx.fillRect(mx - 1, my - 1, 3, 3);
    // Warm Gargantua rim light on right-facing modules
    ctx.fillStyle = Math.cos(a) > 0 ? "#fde68a" : "#a1a1aa";
    ctx.fillRect(mx, my - 1, 1, 2);
    // Iconic blue thruster glints on select modules
    if (i % 3 === 0) {
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(mx, my, 1, 1);
    }
  }
}

// 6. PINK THEME: Pixel-Art Samurai facing Giant Pink Moon, Mountains & Sakura Canopy
export function drawSamuraiSakura({
  ctx,
  vw,
  vh,
  t,
  prefersReducedMotion,
}: BannerSceneContext) {
  // Deep indigo-plum twilight sky -> glowing pink mist horizon
  ctx.fillStyle = "#161428";
  ctx.fillRect(0, 0, vw, vh);
  ctx.fillStyle = "#211936";
  ctx.fillRect(0, Math.floor(vh * 0.25), vw, Math.ceil(vh * 0.35));
  ctx.fillStyle = "#3a1b47";
  ctx.fillRect(0, Math.floor(vh * 0.52), vw, Math.ceil(vh * 0.2));

  // Faint stars in upper twilight sky
  for (let i = 0; i < 26; i++) {
    const sx = Math.floor(hash01(i * 13.7) * vw);
    const sy = Math.floor(hash01(i * 7.3) * vh * 0.52);
    const tw = Math.sin(t * 2 + i) * 0.5 + 0.5;
    if (tw < 0.3) continue;
    ctx.fillStyle = `rgba(253, 242, 248, ${(0.25 + tw * 0.55).toFixed(2)})`;
    ctx.fillRect(sx, sy, 1, 1);
  }

  // Giant centered glowing pink full moon with craters
  const mx = Math.floor(vw * 0.5);
  const my = Math.floor(vh * 0.43);
  const mr = Math.max(12, Math.floor(vh * 0.27));
  const moonHalo = ctx.createRadialGradient(mx, my, mr * 0.7, mx, my, mr * 1.9);
  moonHalo.addColorStop(0, "rgba(244, 114, 182, 0.55)");
  moonHalo.addColorStop(0.5, "rgba(236, 72, 153, 0.2)");
  moonHalo.addColorStop(1, "rgba(236, 72, 153, 0)");
  ctx.fillStyle = moonHalo;
  ctx.fillRect(0, 0, vw, vh);

  for (let py = my - mr; py <= my + mr; py++) {
    for (let px = mx - mr; px <= mx + mr; px++) {
      const dx = px - mx;
      const dy = py - my;
      if (dx * dx + dy * dy > mr * mr) continue;
      const crater =
        Math.sin(dx * 0.28 + 0.6) * Math.cos(dy * 0.28 - 0.4) +
        0.5 * Math.sin((dx + dy) * 0.22);
      ctx.fillStyle =
        crater > 0.55 ? "#f472b6" : crater > 0.15 ? "#fbcfe8" : "#fff1f2";
      ctx.fillRect(px, py, 1, 1);
    }
  }

  // Jagged snow-pink mountain silhouettes on left & right flanks
  const mistTop = Math.floor(vh * 0.7);
  for (let px = 0; px < vw; px++) {
    const normX = px / vw;
    const ridge1 =
      Math.abs(Math.sin(normX * Math.PI * 4.5 + 0.4)) * vh * 0.16 +
      Math.abs(Math.sin(normX * Math.PI * 9.0)) * vh * 0.05;
    const dipCenter = Math.max(0.25, Math.min(1, Math.abs(normX - 0.5) * 3.1));
    const peakY = Math.floor(mistTop - ridge1 * dipCenter);
    for (let py = peakY; py < mistTop + 4; py++) {
      const depth = py - peakY;
      ctx.fillStyle =
        depth < 2 ? "#fce7f3" : depth < 5 ? "#f472b6" : "#4a1b4d";
      ctx.fillRect(px, py, 1, 1);
    }
  }

  // Neon-pink mist band above foreground cliff
  const gy = Math.floor(vh * 0.87);
  const mistGrad = ctx.createLinearGradient(0, mistTop - 3, 0, gy);
  mistGrad.addColorStop(0, "rgba(244, 114, 182, 0.15)");
  mistGrad.addColorStop(0.55, "rgba(236, 72, 153, 0.72)");
  mistGrad.addColorStop(1, "rgba(244, 63, 142, 0.92)");
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, mistTop - 3, vw, gy - mistTop + 3);

  // Foreground dark ridge
  ctx.fillStyle = "#140718";
  ctx.fillRect(0, gy, vw, vh - gy);
  ctx.fillStyle = "#be185d";
  ctx.fillRect(0, gy, vw, 1);

  // Overhanging Sakura canopies framing top-left & top-right corners
  const sway = prefersReducedMotion ? 0 : Math.round(Math.sin(t * 1.8) * 1);
  const clusters: [number, number, number, number][] = [
    [0, 0, Math.floor(vw * 0.24), 7],
    [0, 5, Math.floor(vw * 0.16), 6],
    [Math.floor(vw * 0.14), 1, Math.floor(vw * 0.14), 5],
    [Math.floor(vw * 0.76), 0, Math.ceil(vw * 0.24), 7],
    [Math.floor(vw * 0.84), 5, Math.ceil(vw * 0.16), 6],
    [Math.floor(vw * 0.72), 1, Math.floor(vw * 0.14), 5],
  ];
  clusters.forEach(([bx, by, bw, bh], idx) => {
    const ox = idx < 3 ? bx : bx + sway;
    ctx.fillStyle = "#9d174d";
    ctx.fillRect(ox, by, bw, bh);
    ctx.fillStyle = "#ec4899";
    ctx.fillRect(ox + 1, by + 1, Math.max(2, bw - 2), Math.max(2, bh - 2));
    ctx.fillStyle = "#f9a8d4";
    ctx.fillRect(ox + 2, by + 1, Math.max(2, bw - 5), 2);
  });

  // Centered Back-View Pixel Samurai Silhouette standing before the pink moon
  const sx = mx;
  const sy = gy;
  const ribbonWave = prefersReducedMotion ? 0 : Math.round(Math.sin(t * 4.5) * 1.4);

  // Flowing pink ribbons drifting up-right behind shoulder
  ctx.fillStyle = "#f472b6";
  for (let k = 0; k < 9; k++) {
    ctx.fillRect(sx + 3 + k, sy - 16 - Math.floor(k * 0.9) + Math.floor(ribbonWave * (k / 8)), 2, 1);
    if (k < 6) {
      ctx.fillRect(sx + 2 + k, sy - 13 - Math.floor(k * 0.8) + Math.floor(ribbonWave * (k / 6)), 1, 1);
    }
  }

  // Diagonal katana held across waist (down-left to up-right)
  for (let k = -11; k <= 8; k++) {
    const kx = sx + k;
    const ky = sy - 10 - Math.floor(k * 0.45);
    ctx.fillStyle = k < -2 ? "#1e0924" : "#f9a8d4";
    ctx.fillRect(kx, ky, 2, 1);
    if (k < -2) {
      ctx.fillStyle = "#f472b6";
      ctx.fillRect(kx, ky - 1, 1, 1);
    }
  }

  // Wide-legged stance (boots & hakama pants)
  ctx.fillStyle = "#16071c";
  ctx.fillRect(sx - 4, sy - 6, 2, 6);
  ctx.fillRect(sx + 2, sy - 6, 2, 6);
  ctx.fillRect(sx - 5, sy - 12, 4, 6);
  ctx.fillRect(sx + 1, sy - 12, 4, 6);
  ctx.fillRect(sx - 4, sy - 16, 8, 5);

  // Layered shoulder armor (sode) & upper torso
  ctx.fillStyle = "#1d0924";
  ctx.fillRect(sx - 6, sy - 20, 12, 4);
  ctx.fillRect(sx - 5, sy - 16, 2, 5);
  ctx.fillRect(sx + 3, sy - 16, 2, 5);
  // Pink moon rim-light along shoulders & armor edges
  ctx.fillStyle = "#f9a8d4";
  ctx.fillRect(sx - 6, sy - 20, 12, 1);
  ctx.fillRect(sx - 4, sy - 13, 8, 1);

  // Head, hair & back scabbard hilt
  ctx.fillStyle = "#16071c";
  ctx.fillRect(sx - 2, sy - 25, 4, 5);
  ctx.fillRect(sx - 1, sy - 28, 1, 3);
  ctx.fillStyle = "#f472b6";
  ctx.fillRect(sx - 2, sy - 25, 4, 1);

  // Falling sakura petals + rising glowing pink firefly orbs
  for (let i = 0; i < 32; i++) {
    const spdY = 5 + hash01(i * 3.7) * 7;
    const spdX = 3 + hash01(i * 8.1) * 5;
    const py = (hash01(i * 5.1) * vh + t * spdY) % vh;
    const px =
      (hash01(i * 11.9) * vw + t * spdX + Math.sin(t * 2 + i) * 4) % vw;
    ctx.fillStyle = i % 3 === 0 ? "#fff1f2" : i % 2 === 0 ? "#f9a8d4" : "#f472b6";
    ctx.fillRect(Math.floor(px), Math.floor(py), i % 4 === 0 ? 1 : 2, 1);
  }
}
