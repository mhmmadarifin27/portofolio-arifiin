import {
  DEFAULT_ADVANCED,
  DEFAULTS,
  ENV_B64,
  ENV_MAX,
  ENV_U,
  ENV_U0,
  ENV_U1,
  ENV_Y,
  FIB_H,
  FIB_U0,
  FIB_U1,
  FIB_W,
  FLOW_COEF,
  LANE_REACH,
  PINCH_SIGMA,
  PW,
  WAIST0,
  type Advanced,
  type FrameMap,
  type LumenCinchProps,
  type RGB,
  type Shape,
} from "./lumenConfig";

const COLOR_CACHE = new Map<string, { c: RGB; a: number } | null>();

function parseColorRaw(raw: string): { c: RGB; a: number } | null {
  let s = raw.trim();
  const v = /^var\(\s*--[^,]+,\s*(.+)\)$/.exec(s);
  if (v) s = v[1].trim();
  if (s[0] === "#") {
    const h = s.slice(1);
    const x = (t: string) => parseInt(t, 16) / 255;
    let c: RGB;
    let a = 1;
    if (h.length === 3 || h.length === 4) {
      c = [x(h[0] + h[0]), x(h[1] + h[1]), x(h[2] + h[2])];
      if (h.length === 4) a = x(h[3] + h[3]);
    } else if (h.length === 6 || h.length === 8) {
      c = [x(h.slice(0, 2)), x(h.slice(2, 4)), x(h.slice(4, 6))];
      if (h.length === 8) a = x(h.slice(6, 8));
    } else return null;
    return c.every(Number.isFinite) && Number.isFinite(a) ? { c, a } : null;
  }
  const m = /^(rgba?|hsla?)\(([^)]*)\)$/i.exec(s);
  if (!m) return null;
  const parts = m[2].split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3) return null;
  const pn = (p: string, scale: number) =>
    p.endsWith("%") ? (parseFloat(p) / 100) * scale : parseFloat(p);
  const a = parts.length > 3 ? pn(parts[3], 1) : 1;
  let rgb: RGB;
  if (m[1].toLowerCase().startsWith("rgb")) {
    rgb = [pn(parts[0], 255) / 255, pn(parts[1], 255) / 255, pn(parts[2], 255) / 255];
  } else {
    const hh = (((parseFloat(parts[0]) % 360) + 360) % 360) / 360;
    const ss = pn(parts[1], 1);
    const ll = pn(parts[2], 1);
    const q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
    const p = 2 * ll - q;
    const f = (t: number) => {
      const w = (t + 1) % 1;
      if (w < 1 / 6) return p + (q - p) * 6 * w;
      if (w < 1 / 2) return q;
      if (w < 2 / 3) return p + (q - p) * (2 / 3 - w) * 6;
      return p;
    };
    rgb = [f(hh + 1 / 3), f(hh), f(hh - 1 / 3)];
  }
  if (!rgb.every(Number.isFinite) || !Number.isFinite(a)) return null;
  return {
    c: rgb.map((ch) => Math.min(1, Math.max(0, ch))) as RGB,
    a: Math.min(1, Math.max(0, a)),
  };
}

export function parseColorA(input: unknown, fallback: RGB): { c: RGB; a: number } {
  if (typeof input !== "string") return { c: fallback, a: 1 };
  let hit = COLOR_CACHE.get(input);
  if (hit === undefined) {
    hit = parseColorRaw(input);
    COLOR_CACHE.set(input, hit);
  }
  return hit ?? { c: fallback, a: 1 };
}

export function parseColor(input: unknown, fallback: RGB): RGB {
  return parseColorA(input, fallback).c;
}

export function asLight(c: RGB): RGB {
  const f = (v: number) => -Math.log(1 - Math.min(v, 0.96) * 0.97);
  return [f(c[0]), f(c[1]), f(c[2])];
}

export function num(v: unknown, d: number, lo = -Infinity, hi = Infinity): number {
  const n = typeof v === "number" && Number.isFinite(v) ? v : d;
  return Math.min(hi, Math.max(lo, n));
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sameProps(a: LumenCinchProps, b: LumenCinchProps | null): boolean {
  if (!b) return false;
  const ka = Object.keys(a) as (keyof LumenCinchProps)[];
  if (ka.length !== Object.keys(b).length) return false;
  for (const k of ka) {
    const x = a[k];
    const y = b[k];
    if (x === y || k === "style") continue;
    if (x && y && typeof x === "object" && typeof y === "object") {
      const ox = x as Record<string, unknown>;
      const oy = y as Record<string, unknown>;
      const kx = Object.keys(ox);
      if (kx.length !== Object.keys(oy).length) return false;
      for (const kk of kx) if (ox[kk] !== oy[kk]) return false;
      continue;
    }
    return false;
  }
  return true;
}

let envBytes: Uint8Array | null = null;
export function envData(): Uint8Array {
  if (envBytes) return envBytes;
  const s = atob(ENV_B64);
  const out = new Uint8Array(ENV_U * ENV_Y);
  for (let i = 0; i < out.length && i < s.length; i++) out[i] = s.charCodeAt(i);
  envBytes = out;
  return out;
}

export function buildFibres(
  nBright: number,
  nBed: number,
  seed: number,
): { bright: Uint8Array; bed: Uint8Array } {
  const rnd = mulberry32(seed * 9973 + 17);
  const span = FIB_U1 - FIB_U0;
  const lay = (
    acc: Float32Array, ch: number, stride: number, u: number, sig: number, amp: number, gate: number,
  ) => {
    const x = ((u - FIB_U0) / span) * FIB_W;
    const k1 = 1 + Math.floor(rnd() * 3);
    const k2 = 4 + Math.floor(rnd() * 6);
    const k3 = 11 + Math.floor(rnd() * 14);
    const p1 = rnd(); const p2 = rnd(); const p3 = rnd();
    const x0 = Math.floor(x - 3 * sig);
    const x1 = Math.ceil(x + 3 * sig);
    const wts: number[] = [];
    for (let xi = x0; xi <= x1; xi++) {
      wts.push(Math.exp(-0.5 * ((xi + 0.5 - x) / sig) ** 2) / (sig * 2.5066));
    }
    for (let row = 0; row < FIB_H; row++) {
      const s = row / FIB_H;
      const n =
        0.5 * Math.sin(2 * Math.PI * (k1 * s + p1)) +
        0.32 * Math.sin(2 * Math.PI * (k2 * s + p2)) +
        0.18 * Math.sin(2 * Math.PI * (k3 * s + p3));
      const t = Math.min(1, Math.max(0, (n + gate) / 0.8));
      const a = amp * t * t * (3 - 2 * t);
      if (a <= 0.002) continue;
      for (let xi = x0, k = 0; xi <= x1; xi++, k++) {
        if (xi < 0 || xi >= FIB_W) continue;
        acc[(row * FIB_W + xi) * stride + ch] += a * wts[k];
      }
    }
  };
  const accB = new Float32Array(FIB_W * FIB_H * 4);
  for (let f = 0; f < nBright; f++) {
    const u = -0.05 + 1.1 * ((f + rnd()) / nBright);
    const r = rnd();
    const ch = r < 0.4 ? 0 : r < 0.62 ? 1 : r < 0.82 ? 2 : 3;
    lay(accB, ch, 4, u, 0.8 + 0.7 * rnd(), 0.35 + 0.65 * rnd(), 0.02);
  }
  const accD = new Float32Array(FIB_W * FIB_H);
  for (let f = 0; f < nBed; f++) {
    lay(accD, 0, 1, -0.06 + 1.12 * rnd(), 0.6 + 0.5 * rnd(), 0.2 + 0.6 * rnd(), 0.35);
  }
  const enc = (acc: Float32Array) => {
    const out = new Uint8Array(acc.length);
    for (let i = 0; i < acc.length; i++) {
      out[i] = Math.min(255, Math.round(Math.sqrt(Math.min(1, acc[i] * 1.6)) * 255));
    }
    return out;
  };
  return { bright: enc(accB), bed: enc(accD) };
}

export function frameToWorld(m: FrameMap, sx: number, sy: number): [number, number] {
  const vx = sx - m.cx;
  const vy = sy - m.cy;
  const st = Math.sin(m.tilt);
  const ry = (vy * m.persp) / Math.max(Math.cos(m.tilt) * m.persp + vy * st, 1);
  const k = m.persp / Math.max(m.persp - ry * st, 1);
  const rx = vx / k;
  const qx = rx * m.ca + ry * m.sa;
  const qy = -rx * m.sa + ry * m.ca;
  return [qx / m.unit + PW * 0.5, qy / m.unit + 0.5];
}

export function shapeOf(p: LumenCinchProps, adv: Advanced, ph: number, out: Shape): Shape {
  const lean0 = num(adv.lean, DEFAULT_ADVANCED.lean, 0, 200) / 100;
  const lean =
    lean0 +
    (num(adv.twist, DEFAULT_ADVANCED.twist, 0, 20) / 100) * 5 * Math.sin(ph) * (lean0 > 0 ? 1 : 0);
  out[0] = (1 + lean) / 2;
  out[1] = (1 - lean) / 2;
  out[2] =
    (1.5 - num(p.pinch, DEFAULTS.pinch, 0, 100) / 100) *
    (1 + (num(adv.breathe, DEFAULT_ADVANCED.breathe, 0, 30) / 100) * Math.sin(ph));
  out[3] = num(adv.waistY, DEFAULT_ADVANCED.waistY, 30, 70) / 100 - WAIST0;
  return out;
}

const HIT_A = new Float64Array(4);
const HIT_DA = new Float64Array(4);
const HIT_ROW = { a: new Float64Array(4), c: 0, wy: 1 };
const HIT_CUB = [0, 0];
const HIT_LANE = [0, 0];

function hitCoefY(y: number, out: Float64Array) {
  const yc = Math.min(1, Math.max(0, y));
  const t = yc - 0.5;
  for (let i = 0; i < 4; i++) { HIT_A[i] = FLOW_COEF[24 + i]; HIT_DA[i] = 0; }
  for (let j = 5; j >= 0; j--) {
    for (let i = 0; i < 4; i++) {
      HIT_DA[i] = HIT_DA[i] * t + HIT_A[i];
      HIT_A[i] = HIT_A[i] * t + FLOW_COEF[j * 4 + i];
    }
  }
  const dy = y - yc;
  const run = Math.sign(dy) * 0.15 * (1 - Math.exp(-Math.abs(dy) / 0.15));
  for (let i = 0; i < 4; i++) out[i] = HIT_A[i] + HIT_DA[i] * run;
}

function hitCub(a: Float64Array, u: number): number[] {
  const uc = Math.min(1.25, Math.max(-0.25, u));
  const d = a[1] + uc * (2 * a[2] + 3 * uc * a[3]);
  const v = a[0] + uc * (a[1] + uc * (a[2] + uc * a[3]));
  HIT_CUB[0] = v + d * (u - uc);
  HIT_CUB[1] = d;
  return HIT_CUB;
}

function hitRowAt(sh: Shape, y: number) {
  const yb = y - sh[3];
  hitCoefY(yb, HIT_ROW.a);
  HIT_ROW.c = (sh[0] - sh[1]) * hitCub(HIT_ROW.a, 0.5)[0] + sh[1];
  const g = (yb - WAIST0) / PINCH_SIGMA;
  HIT_ROW.wy = 1 + (sh[2] - 1) * Math.exp(-g * g);
}

function hitLaneX(sh: Shape, u: number): number[] {
  const r = HIT_ROW;
  const [fx, fd] = hitCub(r.a, u);
  const [gx, gd] = hitCub(r.a, 1 - u);
  const x = sh[0] * fx - sh[1] * gx + sh[1];
  const d = sh[0] * fd + sh[1] * gd;
  HIT_LANE[0] = r.c + (x - r.c) * r.wy;
  HIT_LANE[1] = Math.max(d * r.wy, 0.02);
  return HIT_LANE;
}

function hitEnvRow(env: Uint8Array, u: number, y: number): number {
  const fx = Math.min(ENV_U - 1, Math.max(0, ((u - ENV_U0) / (ENV_U1 - ENV_U0)) * (ENV_U - 1)));
  const fy = Math.min(ENV_Y - 1, Math.max(0, y * (ENV_Y - 1)));
  const x0 = Math.min(ENV_U - 2, Math.floor(fx));
  const y0 = Math.min(ENV_Y - 2, Math.floor(fy));
  const tx = fx - x0; const ty = fy - y0;
  const at = (x: number, yy: number) => env[yy * ENV_U + x] / 255;
  return (at(x0, y0) * (1 - tx) + at(x0 + 1, y0) * tx) * (1 - ty) +
    (at(x0, y0 + 1) * (1 - tx) + at(x0 + 1, y0 + 1) * tx) * ty;
}

function hitEnvAt(env: Uint8Array, u: number, y: number): number {
  const yc = Math.min(1, Math.max(0, y));
  let e = hitEnvRow(env, u, yc);
  const d = Math.abs(y - yc);
  if (d > 0) {
    const slope = (e - hitEnvRow(env, u, yc < 0.5 ? 0.04 : 0.96)) / 0.04;
    e = Math.max(e + slope * 0.08 * (1 - Math.exp(-d / 0.08)), 0);
  }
  const ss = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const edge = ss(ENV_U0, ENV_U0 + 0.1, u) * (1 - ss(ENV_U1 - 0.1, ENV_U1, u));
  return (e * e * ENV_MAX * edge) / (1 + (1.5 * d * d) / (d + 0.15));
}

export function lightAt(env: Uint8Array, sh: Shape, wx: number, wy: number): number {
  hitRowAt(sh, wy);
  const xf = wx / PW;
  const xl = hitLaneX(sh, ENV_U0 - 0.02)[0];
  const xr = hitLaneX(sh, ENV_U1 + 0.02)[0];
  if (xf < Math.min(xl, xr) || xf > Math.max(xl, xr)) return 0;
  const x0 = hitLaneX(sh, 0)[0];
  const x1 = hitLaneX(sh, 1)[0];
  let u = (xf - x0) / Math.max(x1 - x0, 1e-3);
  for (let i = 0; i < 2; i++) {
    const [fx, fd] = hitLaneX(sh, u);
    u -= (fx - xf) / fd;
  }
  return Math.max(hitEnvAt(env, u - LANE_REACH, wy), hitEnvAt(env, u, wy), hitEnvAt(env, u + LANE_REACH, wy));
}
