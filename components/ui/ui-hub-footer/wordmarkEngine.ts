export const FONT_FAMILY = `"Inter", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
export const GLYPHS = "+*=#%-:.";
export const STRAY = "01[]{}<>?=@*.|";
const SPLIT = 0.52;
const BLEND = 0.36;
const FADE_END = 0.72;
const INTRO_MS = 2200;

export interface WordmarkPt {
  x: number;
  y: number;
  top: boolean;
  g: string;
  ox: number;
  oy: number;
  rv: number;
}

export interface WordmarkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  g: string;
  life: number;
}

export interface WordmarkPtr {
  x: number;
  y: number;
  sx: number;
  sy: number;
  on: boolean;
  h: number;
  lx: number;
  ly: number;
}

export interface WordmarkScene {
  W: number;
  H: number;
  cell: number;
  pts: WordmarkPt[];
  dust: { x: number; y: number; g: string; p: number }[];
  solid: HTMLCanvasElement;
  work: HTMLCanvasElement;
  wx: CanvasRenderingContext2D;
}

const font = (s: number) => `700 ${s}px ${FONT_FAMILY}`;
const ease = (v: number) => 1 - Math.pow(1 - v, 3);

export function buildWordmarkScene(
  c: HTMLCanvasElement,
  x: CanvasRenderingContext2D,
  text: string,
  isLight = false,
): WordmarkScene | null {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = c.getBoundingClientRect();
  const W = Math.round(r.width);
  const H = Math.round(r.height);
  if (W < 2 || H < 2) return null;

  const bw = Math.max(1, Math.round(W * dpr));
  const bh = Math.max(1, Math.round(H * dpr));
  c.width = bw;
  c.height = bh;
  x.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cell = Math.max(5, Math.round(W / 165));
  let fs = H * 1.45;
  const m = document.createElement("canvas").getContext("2d");
  if (!m) return null;
  m.font = font(fs);
  const measured = m.measureText(text).width;
  if (measured > 0) fs *= Math.min(1, (W * 0.95) / measured);
  m.font = font(fs);
  const tw = m.measureText(text).width;
  const asc = m.measureText(text[0] || "T").actualBoundingBoxAscent || fs * 0.72;
  const base = Math.min(H * 0.9, Math.max(asc + H * 0.1, (H + asc) * 0.54));
  const left = Math.max(0, (W - tw) * 0.5);

  const off = document.createElement("canvas");
  const ox = off.getContext("2d");
  if (!ox) return null;
  off.width = W;
  off.height = H;
  ox.font = font(fs);
  ox.textBaseline = "alphabetic";
  ox.fillStyle = "#fff";
  ox.fillText(text, left, base);

  const d = ox.getImageData(0, 0, W, H).data;
  const pts: WordmarkPt[] = [];
  for (let y = 0; y < H; y += cell) {
    for (let xx = 0; xx < W; xx += cell * 0.62) {
      const px = Math.min(W - 1, xx | 0);
      const py = Math.min(H - 1, y | 0);
      if (d[(py * W + px) * 4 + 3] > 110) {
        pts.push({
          x: xx, y, top: y + cell * 0.5 < H * BLEND,
          g: GLYPHS[(Math.random() * GLYPHS.length) | 0],
          ox: 0, oy: 0, rv: (xx / W) * 0.55 + Math.random() * 0.2,
        });
      }
    }
  }

  const solid = document.createElement("canvas");
  solid.width = bw; solid.height = bh;
  const sx = solid.getContext("2d");
  if (!sx) return null;
  sx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const gr = sx.createLinearGradient(0, H * 0.1, 0, H * FADE_END);
  if (isLight) {
    gr.addColorStop(0, "#171717");
    gr.addColorStop(0.35, "#262626");
    gr.addColorStop(0.55, "rgba(64,64,64,.72)");
    gr.addColorStop(0.75, "rgba(120,90,40,.35)");
    gr.addColorStop(0.9, "rgba(180,100,20,.1)");
    gr.addColorStop(1, "rgba(180,100,20,0)");
  } else {
    gr.addColorStop(0, "#fffef8");
    gr.addColorStop(0.35, "#f3f4f6");
    gr.addColorStop(0.5, "rgba(225,228,238,.78)");
    gr.addColorStop(0.65, "rgba(195,200,218,.44)");
    gr.addColorStop(0.8, "rgba(160,168,192,.18)");
    gr.addColorStop(0.92, "rgba(130,140,168,.05)");
    gr.addColorStop(1, "rgba(100,110,140,0)");
  }
  sx.font = font(fs); sx.textBaseline = "alphabetic"; sx.fillStyle = gr;
  sx.fillText(text, left, base);
  sx.globalCompositeOperation = "destination-in";
  sx.fillStyle = "#000"; sx.fillRect(0, 0, W, H * FADE_END);

  const work = document.createElement("canvas");
  work.width = bw; work.height = bh;
  const wx = work.getContext("2d");
  if (!wx) return null;
  wx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const dust = Array.from({ length: Math.round(W / 42) }, () => ({
    x: W * (0.25 + Math.random() * 0.5),
    y: H * (0.05 + Math.random() * 0.55),
    g: STRAY[(Math.random() * STRAY.length) | 0],
    p: Math.random() * Math.PI * 2,
  }));

  return { W, H, cell, pts, dust, solid, work, wx };
}

export function renderWordmarkFrame(
  x: CanvasRenderingContext2D,
  scene: WordmarkScene,
  ptr: WordmarkPtr,
  sparks: WordmarkSpark[],
  beamRgb: [number, number, number],
  t: number,
  introStart: number | null,
  isLight = false,
) {
  const { W, H, cell, pts, dust, solid, work, wx } = scene;
  const [br, bg, bb] = beamRgb;
  const ip = introStart === null ? 0 : Math.min(1, Math.max(0, (t - introStart) / INTRO_MS));
  const wp = ease(Math.min(1, Math.max(0, (ip - 0.3) / 0.7)));
  const front = -W * 0.15 + wp * W * 1.35;
  const soft = W * 0.12;

  ptr.sx += (ptr.x - ptr.sx) * 0.22;
  ptr.sy += (ptr.y - ptr.sy) * 0.22;
  ptr.h += ((ptr.on && ip >= 1 ? 1 : 0) - ptr.h) * 0.08;
  const R = Math.max(90, W * 0.14) * (0.4 + 0.6 * ptr.h);
  const hov = ptr.h > 0.01;

  x.clearRect(0, 0, W, H);
  if (ip > 0) {
    if (hov || wp < 1) {
      wx.save(); wx.setTransform(1, 0, 0, 1, 0, 0);
      wx.clearRect(0, 0, work.width, work.height); wx.drawImage(solid, 0, 0); wx.restore();
      if (wp < 1) {
        wx.globalCompositeOperation = "destination-in";
        const wipe = wx.createLinearGradient(front - soft, 0, front, 0);
        wipe.addColorStop(0, "rgba(0,0,0,1)"); wipe.addColorStop(1, "rgba(0,0,0,0)");
        wx.fillStyle = wipe; wx.fillRect(0, 0, W, H);
      }
      if (hov) {
        wx.globalCompositeOperation = "destination-out";
        const hole = wx.createRadialGradient(ptr.sx, ptr.sy, 0, ptr.sx, ptr.sy, R);
        for (let i = 0; i <= 12; i++) {
          const s = i / 12; const f = 1 - s; const e = f * f * (3 - 2 * f);
          hole.addColorStop(s, `rgba(0,0,0,${(ptr.h * 0.95 * e).toFixed(3)})`);
        }
        wx.fillStyle = hole; wx.fillRect(0, 0, W, H);
      }
      wx.globalCompositeOperation = "source-over";
      x.drawImage(work, 0, 0, W, H);
    } else {
      x.drawImage(solid, 0, 0, W, H);
    }
  }

  x.font = `${cell * 1.05}px ${FONT_FAMILY}`;
  const sweep = ((t / 5300) % 1) * (W * 1.6) - W * 0.3;
  for (const p of pts) {
    const age = ip - p.rv;
    if (age <= 0) continue;
    const arrive = Math.min(1, age / 0.12);
    const fresh = 1 - arrive;
    let near = 0;
    if (hov) {
      const dx = p.x - ptr.sx; const dy = p.y - ptr.sy; const dd = Math.hypot(dx, dy);
      const f = Math.max(0, 1 - dd / R);
      near = f * f * (3 - 2 * f) * ptr.h;
      const push = near * near * cell * 1.6; const k = dd || 1;
      p.ox += ((dx / k) * push - p.ox) * 0.2; p.oy += ((dy / k) * push - p.oy) * 0.2;
    } else { p.ox *= 0.85; p.oy *= 0.85; }

    if (p.top) {
      const edge = wp < 1 ? Math.max(0, 1 - Math.abs(p.x - (front - soft * 0.3)) / soft) : 0;
      const show = Math.max(near, edge * 0.9, fresh * 0.8);
      if (show <= 0.02) continue;
      if (Math.random() < 0.12 * show + fresh * 0.5) p.g = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      x.fillStyle = isLight
        ? `rgba(${Math.round(br * 0.85)},${Math.round(bg * 0.72)},${Math.round(bb * 0.4)},${Math.min(1, show * 1.1)})`
        : `rgba(${Math.round(220 + show * 35)},${Math.round(225 + show * 30)},${Math.round(215 + show * 40)},${Math.min(1, show * 1.2)})`;
      x.fillText(p.g, p.x + p.ox, p.y + cell + p.oy);
      continue;
    }
    const lit = Math.max(0, 1 - Math.abs(p.x - sweep) / (W * 0.16)) * (ip >= 1 ? 1 : 0);
    const depth = Math.max(0, (p.y / H - SPLIT) / (1 - SPLIT));
    const r0 = Math.min(1, Math.max(0, (p.y / H - BLEND) / (FADE_END - BLEND)));
    const ramp = r0 * r0 * (3 - 2 * r0);
    const glow = Math.max(lit * 0.6, near, fresh);
    const a = Math.min(1, ((0.85 - depth * 0.6 + lit * 0.25) * ramp + near * 0.6 + fresh * 0.6) * arrive + fresh * 0.4);
    const grR = isLight
      ? Math.round(60 + glow * (br - 60))
      : Math.round(br * 0.78 + glow * (255 - br * 0.78));
    const grG = isLight
      ? Math.round(52 + glow * (bg - 52))
      : Math.round(bg * 0.78 + glow * (255 - bg * 0.78));
    const grB = isLight
      ? Math.round(45 + glow * (bb - 45))
      : Math.round(bb * 0.78 + glow * (255 - bb * 0.78));
    x.fillStyle = `rgba(${grR},${grG},${grB},${a})`;
    if ((lit > 0.4 && Math.random() < 0.04) || Math.random() < 0.1 * near + fresh * 0.6) {
      p.g = GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    x.fillText(p.g, p.x + p.ox, p.y + cell + p.oy);
  }

  if (ip > 0) {
    const bx = W * (0.5 + 0.05 * Math.sin(t / 4200));
    const bw = W * 0.28;
    const bi = Math.min(1, ip * 1.4);
    x.save(); x.globalCompositeOperation = "source-atop";
    const tint = x.createRadialGradient(bx, -H * 0.15, 0, bx, -H * 0.15, bw * 1.6);
    tint.addColorStop(0, `rgba(${br},${bg},${bb},${(isLight ? 0.35 : 0.5) * bi})`);
    tint.addColorStop(0.48, `rgba(${br},${bg},${bb},${(isLight ? 0.18 : 0.24) * bi})`);
    tint.addColorStop(1, `rgba(${br},${bg},${bb},0)`);
    x.fillStyle = tint; x.fillRect(0, 0, W, H); x.restore();
  }

  const da = Math.min(1, Math.max(0, (ip - 0.5) / 0.5));
  if (da > 0) {
    x.font = `${Math.max(9, cell * 1.3)}px ${FONT_FAMILY}`;
    for (const s of dust) {
      const a = (0.15 + 0.3 * (0.5 + 0.5 * Math.sin(t / 900 + s.p))) * da;
      x.fillStyle = isLight ? `rgba(120,80,20,${a})` : `rgba(${br},${bg},${bb},${a * 0.85})`;
      x.fillText(s.g, s.x, s.y);
    }
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx; s.y += s.vy; s.vy -= 0.02; s.life -= 0.018;
    if (s.life <= 0) { sparks.splice(i, 1); continue; }
    x.fillStyle = isLight
      ? `rgba(${br},${bg},${bb},${s.life * 0.75})`
      : `rgba(255,248,220,${s.life * 0.75})`;
    x.fillText(s.g, s.x, s.y);
  }
}
