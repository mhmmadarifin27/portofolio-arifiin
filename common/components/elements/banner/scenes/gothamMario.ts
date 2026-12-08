import { BAT_EMBLEM, BannerSceneContext, hash01 } from "../types";

// 1. DARK THEME: Batman Gotham Night & Bat-Signal
export function drawGothamBatman({
  ctx,
  vw,
  vh,
  t,
  prefersReducedMotion,
}: BannerSceneContext) {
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
}

// 2. LIGHT THEME: Classic Pixel-Art Mario Bros World
export function drawMarioBros({ ctx, vw, vh, t }: BannerSceneContext) {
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
  ctx.fillStyle = "#7c2d12";
  for (let by = groundY + 3; by < vh; by += 4) {
    ctx.fillRect(0, by, vw, 1);
  }
  const scrollOff = Math.floor((t * 14) % 8);
  for (let bx = -scrollOff; bx < vw; bx += 8) {
    ctx.fillRect(bx, groundY + 1, 1, 3);
    ctx.fillRect(bx + 4, groundY + 4, 1, 4);
  }

  // Background green Mario hills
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

  const runCycle = t % 3.4;
  const isJumping = runCycle > 1.3 && runCycle < 1.95;
  const jumpProgress = isJumping ? (runCycle - 1.3) / 0.65 : 0;
  const jumpArc = isJumping ? Math.sin(jumpProgress * Math.PI) * 12 : 0;
  const hitBlock = isJumping && jumpProgress > 0.35 && jumpProgress < 0.65;
  const blockBump = hitBlock ? -2 : 0;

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
  ctx.fillStyle = "#78350f";
  ctx.fillRect(platX + 2, platY + 1 + blockBump, 3, 1);
  ctx.fillRect(platX + 4, platY + 2 + blockBump, 1, 1);
  ctx.fillRect(platX + 3, platY + 3 + blockBump, 1, 1);
  ctx.fillRect(platX + 3, platY + 5 + blockBump, 1, 1);

  // Popping golden coin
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

  // Pixel Mario character
  const mx = Math.floor(platX + 2 + Math.sin(t * 1.8) * 16);
  const my = Math.floor(groundY - jumpArc);
  const step = Math.floor(t * 10) % 2;

  ctx.fillStyle = "#ef4444";
  ctx.fillRect(mx - 2, my - 11, 6, 2);
  ctx.fillRect(mx - 1, my - 12, 4, 1);
  ctx.fillStyle = "#fed7aa";
  ctx.fillRect(mx - 1, my - 9, 4, 3);
  ctx.fillStyle = "#451a03";
  ctx.fillRect(mx + 1, my - 9, 1, 1);
  ctx.fillRect(mx, my - 7, 3, 1);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(mx - 2, my - 6, 6, 2);
  ctx.fillStyle = "#2563eb";
  ctx.fillRect(mx - 1, my - 5, 4, 3);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(mx - 1, my - 5, 1, 1);
  ctx.fillRect(mx + 2, my - 5, 1, 1);
  ctx.fillStyle = "#78350f";
  if (isJumping) {
    ctx.fillRect(mx - 2, my - 2, 2, 2);
    ctx.fillRect(mx + 2, my - 3, 2, 2);
  } else {
    ctx.fillRect(mx - 2 + step, my - 2, 2, 2);
    ctx.fillRect(mx + 2 - step, my - 2, 2, 2);
  }
}
