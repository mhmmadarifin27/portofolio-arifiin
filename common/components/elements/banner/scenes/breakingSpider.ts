import { BannerSceneContext, hash01 } from "../types";

// 7. YELLOW THEME: Breaking Bad — New Mexico Desert, Iconic RV, Mr. White & Jesse
export function drawBreakingBad({ ctx, vw, vh, t }: BannerSceneContext) {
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

  // Iconic Breaking Bad RV (Fleetwood Bounder)
  const rvX = Math.floor(vw * 0.16);
  const rvY = groundY;
  ctx.fillStyle = "rgba(28, 25, 23, 0.45)";
  ctx.fillRect(rvX - 1, rvY, 34, 2);
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(rvX, rvY - 14, 30, 12);
  ctx.fillRect(rvX + 30, rvY - 9, 3, 7);
  ctx.fillStyle = "#92400e";
  ctx.fillRect(rvX, rvY - 7, 32, 2);
  ctx.fillStyle = "#d97706";
  ctx.fillRect(rvX, rvY - 5, 32, 1);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(rvX + 3, rvY - 12, 7, 4);
  ctx.fillRect(rvX + 13, rvY - 12, 8, 4);
  ctx.fillRect(rvX + 24, rvY - 12, 6, 4);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(rvX + 8, rvY - 16, 5, 2);
  ctx.fillRect(rvX + 18, rvY - 16, 2, 2);
  ctx.fillStyle = "#171717";
  ctx.fillRect(rvX + 4, rvY - 3, 5, 4);
  ctx.fillRect(rvX + 23, rvY - 3, 5, 4);
  ctx.fillStyle = "#a3a3a3";
  ctx.fillRect(rvX + 6, rvY - 2, 1, 2);
  ctx.fillRect(rvX + 25, rvY - 2, 1, 2);

  // Animated pale-blue/white chemical smoke puffs
  for (let i = 0; i < 9; i++) {
    const prog = (t * 0.45 + i * 0.11) % 1;
    const smX = Math.floor(
      rvX + 18 + Math.sin(t * 2 + i * 1.5) * (2 + prog * 7),
    );
    const smY = Math.floor(rvY - 17 - prog * 22);
    const sz = 2 + Math.floor(prog * 3);
    ctx.fillStyle =
      i % 3 === 0
        ? `rgba(125, 211, 252, ${((1 - prog) * 0.55).toFixed(2)})`
        : `rgba(254, 249, 195, ${((1 - prog) * 0.65).toFixed(2)})`;
    ctx.fillRect(smX, smY, sz, sz);
  }

  // Yellow Hazmat Suit character helper
  const drawHazmatChar = (
    cx: number,
    cy: number,
    isWalt: boolean,
    bob: number,
  ) => {
    const y = cy + bob;
    ctx.fillStyle = "#1c1917";
    ctx.fillRect(cx - 2, cy - 2, 2, 2);
    ctx.fillRect(cx + 1, cy - 2, 2, 2);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(cx - 2, y - 5, 2, 3);
    ctx.fillRect(cx + 1, y - 5, 2, 3);
    ctx.fillRect(cx - 3, y - 11, 7, 6);
    ctx.fillStyle = "#ca8a04";
    ctx.fillRect(cx, y - 11, 1, 6);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(cx - 4, y - 7, 1, 2);
    ctx.fillRect(cx + 4, y - 7, 1, 2);
    ctx.fillStyle = "#fde047";
    ctx.fillRect(cx - 2, y - 16, 5, 5);
    ctx.fillStyle = "#fed7aa";
    ctx.fillRect(cx - 1, y - 15, 3, 4);
    if (isWalt) {
      ctx.fillStyle = "#1c1917";
      ctx.fillRect(cx - 1, y - 14, 3, 1);
      ctx.fillStyle = "#78350f";
      ctx.fillRect(cx, y - 12, 1, 1);
    } else {
      ctx.fillStyle = "#78350f";
      ctx.fillRect(cx - 1, y - 16, 3, 1);
      ctx.fillStyle = "#334155";
      ctx.fillRect(cx - 1, y - 13, 3, 2);
    }
  };

  const waltBob = Math.floor(Math.sin(t * 2.4) * 0.5);
  const jesseBob = Math.floor(Math.sin(t * 2.4 + 1.5) * 0.5);
  drawHazmatChar(Math.floor(vw * 0.62), groundY, true, waltBob);
  drawHazmatChar(Math.floor(vw * 0.72), groundY, false, jesseBob);

  // Floating golden desert dust motes
  for (let i = 0; i < 18; i++) {
    const px = Math.floor(
      (hash01(i * 6.7) * vw + t * (7 + (i % 3) * 3)) % vw,
    );
    const py = Math.floor(vh * 0.35 + hash01(i * 4.1) * vh * 0.48);
    ctx.fillStyle = "rgba(254, 240, 138, 0.45)";
    ctx.fillRect(px, py, 1, 1);
  }
}

// 8. RED THEME: Spider-Man Swinging Over Crimson NYC Skyline
export function drawSpiderMan({ ctx, vw, vh, t }: BannerSceneContext) {
  ctx.fillStyle = "#1a0509";
  ctx.fillRect(0, 0, vw, vh);
  ctx.fillStyle = "#3b0a14";
  ctx.fillRect(0, Math.floor(vh * 0.28), vw, Math.ceil(vh * 0.72));
  ctx.fillStyle = "#6b1121";
  ctx.fillRect(0, Math.floor(vh * 0.58), vw, Math.ceil(vh * 0.42));

  // Corner spider-web strands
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

  // Glowing crimson moon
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

  // NYC Skyline + Empire State spire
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

  // Web-Swinging Pixel Spider-Man
  const anchorX = Math.floor(vw * 0.52);
  const anchorY = 0;
  const swingAngle = Math.sin(t * 2.1) * 0.68;
  const ropeLen = Math.floor(vh * 0.48);
  const spX = Math.round(anchorX + Math.sin(swingAngle) * ropeLen);
  const spY = Math.round(anchorY + Math.cos(swingAngle) * ropeLen);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(anchorX, anchorY);
  ctx.lineTo(spX, spY - 4);
  ctx.stroke();

  ctx.fillStyle = "#1d4ed8";
  ctx.fillRect(spX - 3, spY + 2, 2, 3);
  ctx.fillRect(spX + 1, spY + 1, 3, 2);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(spX - 4, spY + 4, 2, 2);
  ctx.fillRect(spX + 3, spY + 2, 2, 2);
  ctx.fillStyle = "#1d4ed8";
  ctx.fillRect(spX - 2, spY - 3, 5, 5);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(spX - 1, spY - 3, 3, 4);
  ctx.fillRect(spX - 1, spY - 5, 2, 2);
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(spX - 2, spY - 7, 5, 4);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(spX - 1, spY - 6, 1, 1);
  ctx.fillRect(spX + 1, spY - 6, 1, 1);
}
