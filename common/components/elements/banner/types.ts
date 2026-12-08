export interface BannerSceneContext {
  ctx: CanvasRenderingContext2D;
  vw: number;
  vh: number;
  t: number;
  prefersReducedMotion: boolean;
}

export const BAT_EMBLEM = [
  "001000101000100",
  "011101111101110",
  "111111111111111",
  "111111111111111",
  "011011111110110",
  "000001111100000",
  "000000010000000",
];

export function hash01(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}
