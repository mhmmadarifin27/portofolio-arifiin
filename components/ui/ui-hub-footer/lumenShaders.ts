import {
  ENV_MAX,
  ENV_U,
  ENV_U0,
  ENV_U1,
  ENV_Y,
  FIB_PERIOD,
  FIB_U0,
  FIB_U1,
  FIB_W,
  GLINT_SEG,
  PINCH_SIGMA,
  PW,
  WAIST0,
} from "./lumenConfig";

const HEAD = `#version 300 es
precision highp float;
precision highp int;
`;

const FLOW_GLSL = `
uniform vec4 uFc[7];
uniform vec4 uShape;
uniform vec4 uMap;
uniform vec4 uMap2;
uniform vec2 uFrame;
uniform vec4 uDof;
uniform sampler2D uEnv;
const float PW = ${PW.toFixed(7)};
const float WAIST0 = ${WAIST0.toFixed(3)};
const float PINCH_SIGMA = ${PINCH_SIGMA.toFixed(3)};

uint hu(uint x) { x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return x; }
vec4 h4(uint x) {
    uint a = hu(x); uint b = hu(a ^ 0x9e3779b9u); uint c = hu(b ^ 0x85ebca6bu); uint d = hu(c ^ 0xc2b2ae35u);
    return vec4(float(a >> 8u), float(b >> 8u), float(c >> 8u), float(d >> 8u)) * (1.0 / 16777216.0);
}
vec4 coefY(float y) {
    float yc = clamp(y, 0.0, 1.0);
    float t = yc - 0.5;
    vec4 a = uFc[6];
    vec4 da = vec4(0.0);
    for (int j = 5; j >= 0; j--) { da = da * t + a; a = a * t + uFc[j]; }
    float dy = y - yc;
    return a + da * (sign(dy) * 0.15 * (1.0 - exp(-abs(dy) / 0.15)));
}
vec2 cub(vec4 a, float u) {
    float uc = clamp(u, -0.25, 1.25);
    float d = a.y + uc * (2.0 * a.z + 3.0 * uc * a.w);
    float v = a.x + uc * (a.y + uc * (a.z + uc * a.w));
    return vec2(v + d * (u - uc), d);
}
struct Row { vec4 a; float c; float wy; };
Row rowAt(float y) {
    Row r;
    float yb = y - uShape.w;
    r.a = coefY(yb);
    r.c = (uShape.x - uShape.y) * cub(r.a, 0.5).x + uShape.y;
    float g = (yb - WAIST0) / PINCH_SIGMA;
    r.wy = 1.0 + (uShape.z - 1.0) * exp(-g * g);
    return r;
}
vec2 laneX(Row r, float u) {
    vec2 f = cub(r.a, u);
    vec2 g = cub(r.a, 1.0 - u);
    float x = uShape.x * f.x - uShape.y * g.x + uShape.y;
    float d = uShape.x * f.y + uShape.y * g.y;
    return vec2(r.c + (x - r.c) * r.wy, max(d * r.wy, 0.02));
}
vec2 worldAt(float u, float y) { return vec2(PW * laneX(rowAt(y), u).x, y); }
float dofAt(float y) { return uDof.z * pow(max(abs(y - uDof.x) - uDof.y, 0.0), 1.3); }
float endsAt(float y) { return smoothstep(0.03, 0.2, max(abs(y - uDof.x) - uDof.y, 0.0)); }
vec2 toScreen(vec2 w) {
    vec2 q = (w - vec2(PW * 0.5, 0.5)) * uMap2.x;
    vec2 r = vec2(q.x * uMap.x - q.y * uMap.y, q.x * uMap.y + q.y * uMap.x);
    float k = uMap.w / max(uMap.w - r.y * sin(uMap.z), 1.0);
    return uMap2.yz + vec2(r.x, r.y * cos(uMap.z)) * k;
}
vec2 toWorld(vec2 s) {
    vec2 v = s - uMap2.yz;
    float st = sin(uMap.z);
    float ry = v.y * uMap.w / max(cos(uMap.z) * uMap.w + v.y * st, 1.0);
    float k = uMap.w / max(uMap.w - ry * st, 1.0);
    vec2 r = vec2(v.x / k, ry);
    vec2 q = vec2(r.x * uMap.x + r.y * uMap.y, -r.x * uMap.y + r.y * uMap.x);
    return q / uMap2.x + vec2(PW * 0.5, 0.5);
}
vec4 toClip(vec2 s) { return vec4(s.x / uFrame.x * 2.0 - 1.0, 1.0 - s.y / uFrame.y * 2.0, 0.0, 1.0); }
float envRow(float u, float y) {
    vec2 tc = vec2(((u - ${ENV_U0.toFixed(2)}) / ${(ENV_U1 - ENV_U0).toFixed(2)} * ${(ENV_U - 1).toFixed(1)} + 0.5) / ${ENV_U.toFixed(1)},
                   (y * ${(ENV_Y - 1).toFixed(1)} + 0.5) / ${ENV_Y.toFixed(1)});
    return texture(uEnv, tc).r;
}
float envAt(float u, float y) {
    float yc = clamp(y, 0.0, 1.0);
    float e = envRow(u, yc);
    float d = abs(y - yc);
    if (d > 0.0) {
        float yi = yc < 0.5 ? 0.04 : 0.96;
        float slope = (e - envRow(u, yi)) / 0.04;
        e = max(e + slope * 0.08 * (1.0 - exp(-d / 0.08)), 0.0);
    }
    float edge = smoothstep(${ENV_U0.toFixed(2)}, ${(ENV_U0 + 0.1).toFixed(2)}, u) * (1.0 - smoothstep(${(ENV_U1 - 0.1).toFixed(2)}, ${ENV_U1.toFixed(2)}, u));
    return e * e * ${ENV_MAX.toFixed(2)} * edge / (1.0 + 1.5 * d * d / (d + 0.15));
}
`;

export const GLINT_VS = HEAD + FLOW_GLSL + `
uniform vec4 uGl; uniform vec4 uGl2; uniform vec4 uGl3; uniform vec4 uGl4;
uniform vec3 uCoreE; uniform vec3 uBaseE; uniform vec3 uAccE; uniform vec3 uVioE;
out vec4 vA; out float vSc; out vec3 vCore; out vec3 vHalo; out float vI;
const int SEG = ${GLINT_SEG};
void main() {
    int corner = gl_VertexID % 6;
    int seg = gl_VertexID / 6;
    int rowOff = (corner == 2 || corner == 4 || corner == 5) ? 1 : 0;
    float side = (corner == 1 || corner == 3 || corner == 5) ? 1.0 : -1.0;
    uint inst = uint(gl_InstanceID);
    uint NS = uint(uGl.y);
    uint lane = inst / NS;
    uint slot = inst - lane * NS;
    uint sd = uint(uGl2.w) * 0x9E3779B1u;
    vec4 hl = h4(lane * 0x27d4eb2du + sd);
    float u = mix(-0.08, 1.08, (float(lane) + 0.5 + (hl.x - 0.5) * 0.9) / uGl.x);
    float cell = uGl.z;
    float P = uGl2.x;
    float m = (float(slot) + hl.y) * cell - uGl2.y * (0.8 + 0.4 * hl.z);
    float cyc = floor(m / P);
    float mw = m - cyc * P;
    uint cu = uint(int(cyc) + 65536);
    vec4 hs = h4(inst * 0x165667b1u + cu * 0x61c88647u + sd);
    vec4 hs2 = h4(hu(inst ^ 0x5bd1e995u) + cu * 0x2545f491u + sd);
    float yc = uGl.w + mw;
    float flank = smoothstep(0.25, 0.5, abs(u - 0.5));
    float wq = hs.w * (1.0 - 0.75 * flank);
    float spread = laneX(rowAt(yc), u).y / 0.38;
    float len = cell * (0.12 + 0.5 * hs.y * hs.y) * (1.0 + 2.0 * wq * wq) * pow(max(spread, 0.5), 0.9);
    float env = envAt(u, yc);
    float fade = smoothstep(0.0, 0.25, mw) * smoothstep(0.0, 0.25, P - mw);
    if (hs.x > uGl2.z || env * fade < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }

    float tau = float(seg + rowOff) / float(SEG);
    float y = yc + (tau - 0.5) * len;
    vec2 lx = laneX(rowAt(y), u);
    vec2 s0 = toScreen(vec2(PW * lx.x, y));
    vec2 s1 = toScreen(worldAt(u, y + 0.004));
    vec2 t = (s1 - s0) / max(length(s1 - s0), 1e-5);
    vec2 n = vec2(-t.y, t.x);
    float a = sin(3.14159265 * tau); a *= a;
    float dofPx = dofAt(y) * uMap2.x;
    float wU = 0.003 * pow(12.0, wq);
    float body = max(uGl3.x, wU * lx.y * PW * uMap2.x) * (0.35 + 0.65 * sqrt(a));
    float sig = sqrt(body * body + dofPx * dofPx);
    vSc = sqrt(uGl3.x * uGl3.x + dofPx * dofPx);
    float delta = (uGl4.w + uGl4.z * dofPx) * (u < 0.5 ? -1.0 : 1.0);
    float ext = 3.0 * sig + abs(delta) + 1.0;
    gl_Position = toClip(s0 + n * side * ext);
    vA = vec4(side * ext, tau, sig, delta);
    float fl = 1.0 - uGl4.x + uGl4.x * (0.5 + 0.5 * sin(6.2831853 * (uGl4.y * (0.15 + 0.5 * hs2.x) + hs2.y)));
    vI = uGl3.y * env * fade * fl * (0.25 + 0.75 * hs.z * hs.z) * (body / sig);
    float cool = 2.0 * endsAt(yc);
    float hj = hs2.w - 0.5;
    vec3 halo = uBaseE * vec3(1.0, 1.0 + 0.9 * hj, 1.0 + 1.2 * hj);
    vec3 core = uCoreE;
    float slim = 1.0 - smoothstep(0.35, 0.6, wq);
    if (hs2.z < uGl3.z * cool * slim) { halo = uAccE; core = mix(uCoreE, uAccE, 0.7); }
    else if (hs2.z < (uGl3.z + uGl3.w) * cool * slim) { halo = uVioE; core = mix(uCoreE, uVioE, 0.7); }
    float clump = smoothstep(0.5, 0.85, wq);
    vCore = core * (uGl3.x / vSc) * 0.6;
    vHalo = mix(halo, core * 0.6, clump);
}
`;

export const GLINT_FS = HEAD + `
in vec4 vA; in float vSc; in vec3 vCore; in vec3 vHalo; in float vI;
uniform float uOut; out vec4 o;
void main() {
    float a = sin(3.14159265 * vA.y); a *= a;
    float s = max(vA.z, 0.3); float sc = max(min(vSc, s), 0.3);
    vec3 d = vec3(vA.x - vA.w, vA.x, vA.x + vA.w);
    vec3 E = vI * a * (vCore * exp(-0.5 * d * d / (sc * sc)) * sqrt(a) + vHalo * exp(-0.5 * d * d / (s * s)));
    o = vec4(clamp(E, vec3(0.0), vec3(64.0)) * uOut, 0.0);
}
`;

export const DUST_VS = HEAD + FLOW_GLSL + `
uniform vec4 uDu; uniform vec4 uDu2; uniform vec3 uDustE;
out vec3 vC;
void main() {
    uint id = uint(gl_VertexID);
    uint sd = uint(uDu2.x) * 0x297a2d39u;
    vec4 h = h4(id * 0x2c1b3c6du + sd);
    vec4 h2 = h4(hu(id ^ 0x51ed270bu) + sd);
    float u = mix(-0.03, 1.03, h.w);
    float spray = 0.0;
    if (h.x < uDu2.w) {
        float o = 0.13 * h2.y * h2.y;
        u = h2.x < 0.5 ? -0.02 - o : 1.02 + o;
        spray = h2.y;
    }
    float P = uDu.x;
    float m = h.y * P - uDu.y * (0.25 + 0.15 * h.z);
    float mw = m - floor(m / P) * P;
    float y = uDu2.z + mw;
    vec2 s = toScreen(worldAt(u, y));
    float tw = max(0.0, 0.55 + 0.45 * sin(6.2831853 * (uDu2.y * (0.3 + 1.4 * h2.z) + h2.w)));
    float fade = smoothstep(0.0, 0.2, mw) * smoothstep(0.0, 0.2, P - mw);
    float b = uDu.w * tw * fade * (0.25 + 0.75 * h.z) * (1.0 - 0.8 * spray);
    gl_PointSize = uDu.z * (0.8 + 0.7 * h2.x * h2.x);
    gl_Position = b < 0.003 ? vec4(2.0, 2.0, 2.0, 1.0) : toClip(s);
    vC = uDustE * b;
}
`;

export const DUST_FS = HEAD + `
in vec3 vC; uniform float uOut; out vec4 o;
void main() { vec2 r = gl_PointCoord - 0.5; o = vec4(vC * exp(-dot(r, r) * 5.0) * uOut, 0.0); }
`;

export const QUAD_VS = HEAD + `
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const DOWN_FS = HEAD + `
uniform sampler2D uSrc; uniform vec2 uSrcPx; uniform vec2 uDstRes; out vec4 o;
void main() {
    vec2 uv = gl_FragCoord.xy / uDstRes; vec2 d = uSrcPx;
    o = 0.25 * (texture(uSrc, uv + vec2(-d.x, -d.y)) + texture(uSrc, uv + vec2(d.x, -d.y)) +
                texture(uSrc, uv + vec2(-d.x, d.y)) + texture(uSrc, uv + d));
}
`;

export const BLUR_FS = HEAD + `
uniform sampler2D uSrc; uniform vec2 uStep; uniform vec2 uDstRes; out vec4 o;
void main() {
    vec2 uv = gl_FragCoord.xy / uDstRes;
    vec4 acc = texture(uSrc, uv) * 0.16;
    float w[5] = float[5](0.1478, 0.1078, 0.0688, 0.0384, 0.0187);
    for (int i = 0; i < 5; i++) {
        vec2 off = uStep * float(i + 1);
        acc += (texture(uSrc, uv + off) + texture(uSrc, uv - off)) * w[i];
    }
    o = acc / (0.16 + 2.0 * 0.3815);
}
`;

export const FIELD_FS = HEAD + FLOW_GLSL + `
uniform sampler2D uFib; uniform sampler2D uBed; uniform vec2 uBuf; uniform vec4 uFibP;
uniform vec3 uMidE; uniform vec3 uK0; uniform vec3 uK1; uniform vec3 uK2; uniform vec3 uK3;
uniform vec3 uK2s; uniform vec3 uK3s; uniform vec4 uHazeN; uniform vec3 uCoreN; uniform vec3 uBaseN;
uniform vec2 uField; out vec4 o;
const float FIB_SPAN = ${(FIB_U1 - FIB_U0).toFixed(3)};
void main() {
    float pxc = uMap2.w;
    vec2 css = vec2(gl_FragCoord.x, uBuf.y - gl_FragCoord.y) / pxc;
    vec2 w = toWorld(css);
    float y = w.y;
    Row r = rowAt(y);
    float xf = w.x / PW;
    float xl = laneX(r, ${(ENV_U0 - 0.02).toFixed(2)}).x;
    float xr = laneX(r, ${(ENV_U1 + 0.02).toFixed(2)}).x;
    if (xf < min(xl, xr) || xf > max(xl, xr)) { o = vec4(0.0); return; }
    float x0 = laneX(r, 0.0).x; float x1 = laneX(r, 1.0).x;
    float u = (xf - x0) / max(x1 - x0, 1e-3);
    vec2 f = laneX(r, u); u -= (f.x - xf) / f.y;
    f = laneX(r, u); u -= (f.x - xf) / f.y;
    f = laneX(r, u);

    float env = envAt(u, y) * uField.x;
    if (env < 1e-3) { o = vec4(0.0); return; }
    float envB = env * sqrt(env / 0.8);
    float devPerWorld = uMap2.x * pxc;
    float pxPerU = f.y * PW * devPerWorld;
    float dofPx = dofAt(y) * devPerWorld;
    float hairPx = uDof.w * pxc;
    float texPerPx = ${FIB_W.toFixed(1)} / FIB_SPAN / pxPerU;
    float lod = log2(max(1.0, max(texPerPx, 3.4 * sqrt(hairPx * hairPx + dofPx * dofPx) * texPerPx)));
    float cs = endsAt(y);
    vec2 tc = vec2((u - ${FIB_U0.toFixed(3)}) / FIB_SPAN, (y + uFibP.x) / ${FIB_PERIOD.toFixed(2)});
    float dU = uFibP.w * dofPx / pxPerU / FIB_SPAN * (u < 0.5 ? -1.0 : 1.0);
    vec4 fr = textureLod(uFib, tc - vec2(dU, 0.0), lod);
    vec4 fg = textureLod(uFib, tc, lod);
    vec4 fb = textureLod(uFib, tc + vec2(dU, 0.0), lod);
    fr *= fr; fg *= fg; fb *= fb;
    float bed = textureLod(uBed, tc, lod).r;
    float wh = smoothstep(0.5, 1.8, env) * mix(0.35, 1.0, cs);
    vec3 fib = vec3(fr.x, fg.x, fb.x) * uK0 + vec3(fr.y, fg.y, fb.y) * mix(uK1, uK0, wh)
             + vec3(fr.z, fg.z, fb.z) * mix(uK2s, uK2, cs) + vec3(fr.w, fg.w, fb.w) * mix(uK3s, uK3, cs);
    vec3 tint = mix(mix(vec3(1.0), uHazeN.rgb / max(uCoreN, vec3(0.05)), 0.7), vec3(1.0), wh);
    vec3 E = (fib * tint * uFibP.z * env / 0.8 + uMidE * (bed * bed * uFibP.y * (1.0 - 0.6 * cs))) * envB;
    vec3 haze = uHazeN.w * mix(mix(uHazeN.rgb, uBaseN, 0.1), uCoreN, wh * 0.7);
    E += haze * mix(env, envB, 0.5) * mix(1.0, 0.15, cs);
    if (any(isnan(E)) || any(isinf(E))) E = vec3(0.0);
    o = vec4(min(E, vec3(64.0)) * uField.y, 0.0);
}
`;

export const COMP_FS = HEAD + `
uniform sampler2D uScene; uniform sampler2D uBloomA; uniform sampler2D uBloomB;
uniform vec2 uBuf; uniform vec4 uLook; uniform vec4 uBg; uniform vec4 uFx;
uniform vec3 uDustE; uniform float uSeed; uniform float uLightMode; out vec4 o;
uint hu(uint x) { x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return x; }
vec4 h4(uint x) {
    uint a = hu(x); uint b = hu(a ^ 0x9e3779b9u); uint c = hu(b ^ 0x85ebca6bu); uint d = hu(c ^ 0xc2b2ae35u);
    return vec4(float(a >> 8u), float(b >> 8u), float(c >> 8u), float(d >> 8u)) * (1.0 / 16777216.0);
}
void main() {
    float pxc = uLook.w;
    vec2 css = vec2(gl_FragCoord.x, uBuf.y - gl_FragCoord.y) / pxc;
    vec2 uv = gl_FragCoord.xy / uBuf;
    vec3 E = (texture(uScene, uv).rgb * (1.0 - uLook.y) + uLook.y * (0.5 * texture(uBloomA, uv).rgb + 0.5 * texture(uBloomB, uv).rgb)) * uLook.z;
    vec3 lit = 1.0 - exp(-E * uLook.x);
    vec2 cell = floor(css / 14.0);
    vec4 hs = h4(uint(int(cell.x) + 4096) * 0x8da6b343u + uint(int(cell.y) + 4096) * 0xd8163841u + uint(uSeed) * 0xcb1ab31fu);
    float star = 0.0;
    if (hs.x < uFx.z) {
        vec2 c = (cell + 0.15 + 0.7 * hs.yz) * 14.0;
        vec2 dd = (css - c) * pxc;
        float rad = 0.35 * pxc + 0.2;
        float tw = 0.8 + 0.2 * sin(uFx.w * (0.4 + hs.w) * 2.0 + hs.y * 40.0);
        star = (0.08 + 0.55 * hs.w * hs.w * hs.w) * tw * exp(-dot(dd, dd) / (2.0 * rad * rad));
    }
    lit = 1.0 - (1.0 - lit) * (1.0 - star * uDustE / max(max(uDustE.r, uDustE.g), max(uDustE.b, 1e-3)));
    float la = max(max(lit.r, lit.g), lit.b);
    float vd = length(uv - 0.5) * 1.4142;
    float vig = 1.0 - uFx.y * smoothstep(0.35, 1.0, vd);
    if (uLightMode > 0.5) {
        float alpha = clamp(la * 0.82, 0.0, 0.88) * vig;
        vec3 chroma = lit / max(la, 1e-4);
        float whiteness = min(lit.r, min(lit.g, lit.b));
        vec3 ink = mix(chroma * 0.78, vec3(0.11, 0.14, 0.24), smoothstep(0.3, 0.92, whiteness));
        o = vec4(clamp(ink * alpha, 0.0, alpha), alpha);
        return;
    }
    vec3 rgb = lit + uBg.rgb * uBg.a * (1.0 - lit);
    float al = uBg.a + la * (1.0 - uBg.a);
    if (uBg.a < 0.5) {
        rgb *= vig;
        al *= vig;
    } else {
        rgb *= vig;
    }
    vec4 hg = h4(uint(gl_FragCoord.x) * 0x9e3779b1u + uint(gl_FragCoord.y) * 0x85ebca77u + uint(uFx.w * 24.0) * 0xc2b2ae3du);
    rgb += (hg.x - 0.5) * uFx.x * al;
    o = vec4(clamp(rgb, 0.0, al), al);
}
`;
