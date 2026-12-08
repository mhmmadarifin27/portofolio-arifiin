import { BannerSceneContext, hash01 } from "../types";

// 5. BROWN THEME: Wild West Cowboy Sunset, Desert Mesas, Cacti & Tumbleweed
export function drawWildWestCowboy({ ctx, vw, vh, t }: BannerSceneContext) {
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

  const groundY = Math.floor(vh * 0.82);
  ctx.fillStyle = "#1c0e07";
  ctx.fillRect(0, groundY, vw, vh - groundY);

  // Saguaro cacti silhouettes
  const drawCactus = (cx: number, ch: number) => {
    ctx.fillStyle = "#140a05";
    ctx.fillRect(cx, groundY - ch, 2, ch);
    ctx.fillRect(cx - 3, groundY - Math.floor(ch * 0.65), 3, 2);
    ctx.fillRect(
      cx - 3,
      groundY - Math.floor(ch * 0.85),
      2,
      Math.floor(ch * 0.25),
    );
    ctx.fillRect(cx + 2, groundY - Math.floor(ch * 0.5), 3, 2);
    ctx.fillRect(
      cx + 3,
      groundY - Math.floor(ch * 0.72),
      2,
      Math.floor(ch * 0.26),
    );
  };
  drawCactus(Math.floor(vw * 0.14), 13);
  drawCactus(Math.floor(vw * 0.88), 11);

  // Rolling pixel tumbleweed
  const twX = Math.floor(((t * 14) % (vw + 16)) - 8);
  const twBounce = Math.abs(Math.sin(t * 7)) * 2.5;
  const twY = Math.floor(groundY - 3 - twBounce);
  ctx.fillStyle = "#78350f";
  ctx.fillRect(twX - 1, twY - 1, 3, 3);
  ctx.fillStyle = "#451a03";
  ctx.fillRect(twX, twY, 1, 1);

  // Lone Cowboy Silhouette
  const kx = Math.floor(vw * 0.7);
  const ky = groundY;
  const ponchoFlutter = Math.round(Math.sin(t * 5) * 1.2);

  ctx.fillStyle = "#0f0704";
  ctx.fillRect(kx - 2, ky - 5, 2, 5);
  ctx.fillRect(kx + 1, ky - 5, 2, 5);
  ctx.fillStyle = "#29140a";
  ctx.fillRect(kx - 4, ky - 11, 9, 6);
  ctx.fillRect(kx - 6, ky - 9 + Math.min(0, ponchoFlutter), 3, 5);
  ctx.fillStyle = "#ea580c";
  ctx.fillRect(kx - 2, ky - 11, 5, 2);
  ctx.fillStyle = "#0f0704";
  ctx.fillRect(kx - 1, ky - 14, 3, 3);
  ctx.fillStyle = "#1c0e07";
  ctx.fillRect(kx - 5, ky - 15, 11, 1);
  ctx.fillRect(kx - 3, ky - 17, 7, 2);
  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(kx - 3, ky - 16, 7, 1);

  // Warm desert dust particles
  for (let i = 0; i < 18; i++) {
    const px = Math.floor(
      (hash01(i * 7.3) * vw + t * (8 + (i % 4) * 3)) % vw,
    );
    const py = Math.floor(vh * 0.45 + hash01(i * 3.1) * vh * 0.4);
    ctx.fillStyle = "rgba(253, 230, 138, 0.35)";
    ctx.fillRect(px, py, 1, 1);
  }
}

// 6. PINK THEME: Japanese Samurai under Sakura Full Moon & Torii Gate
export function drawSamuraiSakura({ ctx, vw, vh, t }: BannerSceneContext) {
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

  const gy = Math.floor(vh * 0.82);
  ctx.fillStyle = "#120610";
  ctx.fillRect(0, gy, vw, vh - gy);

  // Japanese Torii Gate silhouette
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

  // Blossoming pixel Sakura tree branch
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

  // Pixel Japanese Samurai / Ronin Silhouette
  const sx = Math.floor(vw * 0.72);
  const sy = gy;
  const sashWave = Math.round(Math.sin(t * 5.5) * 1.4);

  ctx.fillStyle = "#0e040d";
  ctx.fillRect(sx - 4, sy - 5, 3, 5);
  ctx.fillRect(sx + 1, sy - 5, 3, 5);
  ctx.fillStyle = "#1f081b";
  ctx.fillRect(sx - 4, sy - 11, 8, 6);
  ctx.fillStyle = "#f472b6";
  ctx.fillRect(sx - 4, sy - 6, 8, 1);
  ctx.fillStyle = "#f8fafc";
  for (let k = 0; k < 10; k++) {
    ctx.fillRect(sx - 9 + k, sy - 4 - Math.floor(k * 0.5), 1, 1);
  }
  ctx.fillStyle = "#f472b6";
  ctx.fillRect(sx + 1, sy - 9, 2, 1);
  ctx.fillStyle = "#0e040d";
  ctx.fillRect(sx - 2, sy - 14, 4, 3);
  ctx.fillStyle = "#2b0f27";
  ctx.fillRect(sx - 6, sy - 15, 12, 2);
  ctx.fillRect(sx - 4, sy - 17, 8, 2);
  ctx.fillStyle = "#f472b6";
  ctx.fillRect(sx - 1, sy - 18, 2, 1);
  ctx.fillRect(sx + 3, sy - 14 + Math.min(0, sashWave), 4, 1);
  ctx.fillRect(sx + 6, sy - 13 + sashWave, 3, 1);

  // Falling pink sakura petals
  for (let i = 0; i < 36; i++) {
    const spdY = 6 + hash01(i * 3.7) * 8;
    const spdX = 4 + hash01(i * 8.1) * 6;
    const py = (hash01(i * 5.1) * vh + t * spdY) % vh;
    const px =
      (hash01(i * 11.9) * vw + t * spdX + Math.sin(t * 2 + i) * 4) % vw;
    ctx.fillStyle = i % 2 === 0 ? "#f9a8d4" : "#f472b6";
    ctx.fillRect(Math.floor(px), Math.floor(py), 2, 1);
  }
}
