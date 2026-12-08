import { BannerSceneContext, hash01 } from "../types";

// 3. GREEN THEME: Doctor Doom in Latveria
export function drawDoctorDoom({
  ctx,
  vw,
  vh,
  t,
  prefersReducedMotion,
}: BannerSceneContext) {
  const surge = !prefersReducedMotion && t % 6.2 > 5.85 && t % 6.2 < 6.08;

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

  // Glowing Emerald Arcane Magic Circle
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
  for (let a = 0; a < 4; a++) {
    const ang = (a / 4) * Math.PI * 2 - t * 1.4;
    const px = Math.round(ax + Math.cos(ang) * (ar - 3));
    const py = Math.round(ay + Math.sin(ang) * (ar - 3));
    ctx.fillStyle = "#ecfdf5";
    ctx.fillRect(px, py, 2, 2);
  }

  if (surge) {
    ctx.fillStyle = "#a7f3d0";
    let lx = ax;
    for (let ly = ay + ar; ly < vh * 0.8; ly += 2) {
      lx += Math.round(Math.sin(ly * 1.3 + t * 20) * 2);
      ctx.fillRect(lx, ly, 1, 2);
    }
  }

  // Latverian Gothic Castle Silhouette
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
    ctx.fillRect(tx + 2, ty - 4, w - 4, 4);
    ctx.fillRect(tx + Math.floor(w / 2), ty - 8, 1, 4);
    ctx.fillStyle = "#10b981";
    ctx.fillRect(tx + Math.floor(w / 2) - 1, ty + 5, 2, 3);
    ctx.fillRect(tx + Math.floor(w / 2) - 1, ty + 12, 2, 3);
  });

  // Doctor Doom Silhouette on rocky cliff
  const dx = Math.floor(vw * 0.72);
  const dy = Math.floor(vh * 0.82);
  const cloakWave = Math.round(Math.sin(t * 4.5) * 1.5);

  ctx.fillStyle = "#040f0a";
  ctx.fillRect(dx - 12, dy, 28, vh - dy);
  ctx.fillStyle = "#10b981";
  ctx.fillRect(dx - 12, dy, 28, 1);

  ctx.fillStyle = "#064e3b";
  ctx.fillRect(dx - 5, dy - 11, 11, 11);
  ctx.fillRect(dx - 9, dy - 9 + Math.min(0, cloakWave), 5, 9);
  ctx.fillRect(dx - 12, dy - 6 + cloakWave, 4, 6);
  ctx.fillStyle = "#64748b";
  ctx.fillRect(dx - 2, dy - 10, 6, 6);
  ctx.fillStyle = "#047857";
  ctx.fillRect(dx - 2, dy - 5, 6, 2);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(dx - 2, dy - 10, 1, 1);
  ctx.fillRect(dx + 3, dy - 10, 1, 1);
  ctx.fillStyle = "#065f46";
  ctx.fillRect(dx - 1, dy - 16, 6, 6);
  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(dx, dy - 15, 4, 4);
  ctx.fillStyle = "#6ee7b7";
  ctx.fillRect(dx + 1, dy - 14, 1, 1);
  ctx.fillRect(dx + 3, dy - 14, 1, 1);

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
}

// 4. BLUE THEME: Pixel-Art Space, Curved Earth Horizon & Satellite
export function drawSpaceEarth({
  ctx,
  vw,
  vh,
  t,
  prefersReducedMotion,
}: BannerSceneContext) {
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
        ctx.fillStyle =
          dist <= radius + 1.3 ? "#bae6fd" : "rgba(56, 189, 248, 0.55)";
        ctx.fillRect(px, py, 1, 1);
        continue;
      }
      if (dist > radius) continue;
      const lx = (px + t * 4.5) * 0.055;
      const ly = py * 0.075;
      const land =
        Math.sin(lx) * Math.cos(ly * 0.9) +
        0.5 * Math.sin(lx * 1.9 + 1.4) * Math.sin(ly * 1.5);
      const clx = (px + t * 9.5) * 0.068;
      const cloud =
        Math.sin(clx + Math.sin(py * 0.14)) * Math.cos(py * 0.18);
      if (cloud > 0.68) ctx.fillStyle = "#f0f9ff";
      else if (land > 0.3) ctx.fillStyle = land > 0.65 ? "#22d3ee" : "#0ea5e9";
      else ctx.fillStyle = radius - dist < 14 ? "#0284c7" : "#0c4a6e";
      ctx.fillRect(px, py, 1, 1);
    }
  }

  // Orbiting satellite
  const satX = Math.round(((t * 5.2 + vw * 0.35) % (vw + 28)) - 14);
  const satY = Math.max(
    6,
    Math.floor(vh * 0.22 - Math.sin((satX / vw) * Math.PI) * 5),
  );
  ctx.fillStyle = "#0369a1";
  ctx.fillRect(satX - 7, satY, 5, 3);
  ctx.fillRect(satX + 5, satY - 1, 5, 3);
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(satX - 1, satY - 1, 4, 4);
  ctx.fillStyle = Math.floor(t * 2.5) % 2 === 0 ? "#38bdf8" : "#ffffff";
  ctx.fillRect(satX + 1, satY - 3, 1, 2);
}
