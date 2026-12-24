import type { CSSProperties } from "react";
import type { ThemeId } from "@/common/stores/theme";

export const REF_W = 1200;
export const REF_H = 800;
export const REF_ASPECT = REF_W / REF_H;
export const PW = 832 / 1248;

export const FLOW_COEF = new Float32Array([
  0.30816, 0.40006, -0.05315, 0.03825,
  0.46095, 0.74368, -0.95943, 0.25752,
  -2.32926, 7.13898, -5.7034, 3.24016,
  0.39316, 3.8443, 0.64143, -5.62281,
  0.57072, -10.80117, 19.14651, -10.95897,
  -0.16449, -15.01109, 8.49324, 12.85689,
  6.02743, -4.75034, 5.28248, -2.22032,
]);

export const WAIST0 = 0.5;
export const PINCH_SIGMA = 0.3;

export const ENV_U = 65;
export const ENV_Y = 97;
export const ENV_U0 = -0.3;
export const ENV_U1 = 1.3;
export const ENV_MAX = 2.6;
export const ENV_B64 =
  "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";

export const FIB_W = 2048;
export const FIB_H = 256;
export const FIB_U0 = -0.15;
export const FIB_U1 = 1.15;
export const FIB_PERIOD = 2;
export const FIBRES_PER_LANE = 2.4;
export const BED_PER_LANE = 4;
export const RANGE_Y0 = -0.75;
export const RANGE_LEN = 2.5;
export const DUST_PER_UNIT = 30000;
export const GLINT_SEG = 10;
export const TILT_PERSPECTIVE = 1.5;
export const MAX_PIXELS = 2.6e6;
export const QUALITY_LEVELS = [1, 0.85, 0.72, 0.6];
export const FLOW_RATE = 1;
export const SMOOTH_FLOW_PX = 45;
export const HOVER_RUSH = 3;
export const LIGHT_REACH = 0.025;
export const LANE_REACH = 0.06;
export const LIGHT_ON = 0.3;
export const LIGHT_OFF = 0.2;
export const CLOCK_RUSH = 0.35;
export const HOVER_IN = 0.35;
export const HOVER_OUT = 0.7;

export const DEFAULTS = {
  background: "#131212",
  baseColor: "#FF6800",
  accentColor: "#FF0000",
  speed: 40,
  scale: 130,
  density: 200,
  pinch: 41,
  fringe: 100,
};

export const DEFAULT_PLACEMENT = { x: 0, y: 0, angle: 0, tilt: 0 };
export type Placement = typeof DEFAULT_PLACEMENT;

export const DEFAULT_ADVANCED = {
  seed: 1,
  lanes: 46,
  occupancy: 55,
  waistY: 50,
  lean: 100,
  streakLength: 18,
  streakWidth: 1,
  defocus: 100,
  coreColor: "#EADBB9",
  violetColor: "#8A6CFF",
  midColor: "#8D6A61",
  hazeColor: "#6E4A40",
  dustColor: "#D8D0C8",
  cyanShare: 15,
  violetShare: 10,
  exposure: 140,
  bloom: 75,
  haze: 60,
  fibres: 100,
  dust: 50,
  stars: 50,
  grain: 12,
  vignette: 10,
  flowSpeed: 40,
  flicker: 30,
  breathe: 6,
  breathePeriod: 6000,
  twist: 2,
  hover: 100,
};
export type Advanced = typeof DEFAULT_ADVANCED;

export interface LumenCinchProps {
  background?: string;
  baseColor?: string;
  accentColor?: string;
  speed?: number;
  scale?: number;
  density?: number;
  pinch?: number;
  fringe?: number;
  placement?: Partial<Placement>;
  advanced?: Partial<Advanced>;
  lightMode?: boolean;
  style?: CSSProperties;
}

export type RGB = [number, number, number];
export type Shape = [number, number, number, number];

export interface Target {
  tex: WebGLTexture;
  fbo: WebGLFramebuffer;
  w: number;
  h: number;
}

export interface FrameMap {
  unit: number;
  cx: number;
  cy: number;
  ca: number;
  sa: number;
  tilt: number;
  persp: number;
}

export interface FooterPalette {
  background: string;
  baseColor: string;
  accentColor: string;
  coreColor: string;
  midColor: string;
  hazeColor: string;
  dustColor: string;
  violetColor: string;
  beamRgb: [number, number, number];
  isLight: boolean;
}

const DARK_GOLD_PALETTE: FooterPalette = {
  background: "rgba(0, 0, 0, 0)",
  baseColor: "#FBE400",
  accentColor: "#FEF08A",
  coreColor: "#FFFDF0",
  midColor: "#8A7618",
  hazeColor: "#3D3308",
  dustColor: "#FEF9C3",
  violetColor: "#F59E0B",
  beamRgb: [251, 228, 0],
  isLight: false,
};

export function getFooterThemePalette(theme: ThemeId): FooterPalette {
  switch (theme) {
    case "light":
      return {
        background: "rgba(0, 0, 0, 0)",
        baseColor: "#D97706",
        accentColor: "#2563EB",
        coreColor: "#FFF7ED",
        midColor: "#B45309",
        hazeColor: "#92400E",
        dustColor: "#D97706",
        violetColor: "#7C3AED",
        beamRgb: [217, 119, 6],
        isLight: true,
      };
    case "green":
      return {
        background: "rgba(0, 0, 0, 0)",
        baseColor: "#10B981",
        accentColor: "#6EE7B7",
        coreColor: "#ECFDF5",
        midColor: "#1E664E",
        hazeColor: "#0B3527",
        dustColor: "#D1FAE5",
        violetColor: "#34D399",
        beamRgb: [16, 185, 129],
        isLight: false,
      };
    case "blue":
      return {
        background: "rgba(0, 0, 0, 0)",
        baseColor: "#38BDF8",
        accentColor: "#7DD3FC",
        coreColor: "#F0F9FF",
        midColor: "#2563EB",
        hazeColor: "#0E2D52",
        dustColor: "#E0F2FE",
        violetColor: "#60A5FA",
        beamRgb: [56, 189, 248],
        isLight: false,
      };
    case "brown":
      return {
        background: "rgba(0, 0, 0, 0)",
        baseColor: "#F59E0B",
        accentColor: "#FDE68A",
        coreColor: "#FEF3C7",
        midColor: "#8A5A2B",
        hazeColor: "#4A2A12",
        dustColor: "#FDE8C8",
        violetColor: "#EA580C",
        beamRgb: [245, 158, 11],
        isLight: false,
      };
    case "pink":
      return {
        background: "rgba(0, 0, 0, 0)",
        baseColor: "#F472B6",
        accentColor: "#FBCFE8",
        coreColor: "#FDF2F8",
        midColor: "#8A3365",
        hazeColor: "#4A1535",
        dustColor: "#FCE7F3",
        violetColor: "#E879F9",
        beamRgb: [244, 114, 182],
        isLight: false,
      };
    case "yellow":
      return {
        background: "rgba(0, 0, 0, 0)",
        baseColor: "#FDE047",
        accentColor: "#FEF9C3",
        coreColor: "#FEFCE8",
        midColor: "#856D1B",
        hazeColor: "#4A3B08",
        dustColor: "#FEF08A",
        violetColor: "#F59E0B",
        beamRgb: [253, 224, 71],
        isLight: false,
      };
    case "red":
      return {
        background: "rgba(0, 0, 0, 0)",
        baseColor: "#EF4444",
        accentColor: "#FCA5A5",
        coreColor: "#FEF2F2",
        midColor: "#8C2D36",
        hazeColor: "#4A1219",
        dustColor: "#FECACA",
        violetColor: "#FB7185",
        beamRgb: [239, 68, 68],
        isLight: false,
      };
    case "dark":
    default:
      return DARK_GOLD_PALETTE;
  }
}
