import {
  BED_PER_LANE,
  DEFAULT_ADVANCED,
  DEFAULTS,
  DUST_PER_UNIT,
  FIB_H,
  FIB_W,
  FIBRES_PER_LANE,
  GLINT_SEG,
  RANGE_LEN,
  RANGE_Y0,
  REF_H,
  type Advanced,
  type FrameMap,
  type LumenCinchProps,
  type RGB,
  type Shape,
  type Target,
} from "./lumenConfig";
import type { LumenGlContext, Uniforms } from "./lumenGl";
import { asLight, buildFibres, num, parseColor, parseColorA, shapeOf } from "./lumenMath";

const shapeTmp: Shape = [0, 0, 0, 0];

function pass(ctx: LumenGlContext, t: Target | null, prog: WebGLProgram) {
  if (!t) return;
  const { gl } = ctx;
  gl.bindFramebuffer(gl.FRAMEBUFFER, t.fbo);
  gl.viewport(0, 0, t.w, t.h);
  gl.useProgram(prog);
  gl.bindVertexArray(ctx.quadVao);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

function setFlowUniforms(
  u: Uniforms, p: LumenCinchProps, adv: Advanced, ph: number,
  map: FrameMap, W: number, H: number, pxPerCss: number,
) {
  const sh = shapeOf(p, adv, ph, shapeTmp);
  u.f4("uShape", sh[0], sh[1], sh[2], sh[3]);
  u.f4("uMap", map.ca, map.sa, map.tilt, map.persp);
  u.f4("uMap2", map.unit, map.cx, map.cy, pxPerCss);
  u.f2("uFrame", W, H);
  u.f4(
    "uDof",
    0.475,
    0.17,
    0.011 * (num(adv.defocus, DEFAULT_ADVANCED.defocus, 0, 300) / 100),
    0.45 * num(adv.streakWidth, DEFAULT_ADVANCED.streakWidth, 1, 20),
  );
  u.i1("uEnv", 7);
}

export function renderLumenFrame(
  ctx: LumenGlContext,
  p: LumenCinchProps,
  map: FrameMap,
  W: number,
  H: number,
  clock: number,
  flowPos: number,
  quality: number,
) {
  const { gl, scene, q4, q8, uField, uGlint, uDust, uDown, uBlur, uComp } = ctx;
  if (!scene || W <= 0 || H <= 0) return;

  const adv: Advanced = { ...DEFAULT_ADVANCED, ...p.advanced };
  const seed = Math.round(num(adv.seed, DEFAULT_ADVANCED.seed, 0, 99));
  const dens = num(p.density, DEFAULTS.density, 10, 200) / 100;
  const lanesBase = num(adv.lanes, DEFAULT_ADVANCED.lanes, 10, 200);
  const NL = Math.max(2, Math.round(lanesBase * dens));
  const nFib = Math.max(6, Math.round(lanesBase * FIBRES_PER_LANE * dens));
  const nBed = Math.max(8, Math.round(lanesBase * BED_PER_LANE * dens));
  const fk = `${nFib}|${nBed}|${seed}`;

  if (fk !== ctx.fibKey) {
    ctx.fibKey = fk;
    const fib = buildFibres(nFib, nBed, seed);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.bindTexture(gl.TEXTURE_2D, ctx.fibTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, FIB_W, FIB_H, 0, gl.RGBA, gl.UNSIGNED_BYTE, fib.bright);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.bindTexture(gl.TEXTURE_2D, ctx.bedTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, FIB_W, FIB_H, 0, gl.RED, gl.UNSIGNED_BYTE, fib.bed);
    gl.generateMipmap(gl.TEXTURE_2D);
  }

  let q: WebGLQuery | null = null;
  if (ctx.timerExt && ctx.queries.length < 4) {
    q = gl.createQuery();
    if (q) gl.beginQuery(ctx.timerExt.TIME_ELAPSED_EXT, q);
  }

  const period = num(adv.breathePeriod, DEFAULT_ADVANCED.breathePeriod, 500, 30000) / 1000;
  const ph = (2 * Math.PI * clock) / period;
  const outScale = ctx.floatOK ? 1 : 0.25;
  const fringeK = num(p.fringe, DEFAULTS.fringe, 0, 100) / 100;

  const coreE = asLight(parseColor(adv.coreColor, [1, 0.91, 0.82]));
  const baseE = asLight(parseColor(p.baseColor, [1, 0.54, 0.23]));
  const accE = asLight(parseColor(p.accentColor, [0.37, 0.88, 0.88]));
  const vioE = asLight(parseColor(adv.violetColor, [0.54, 0.42, 1]));
  const midE = asLight(parseColor(adv.midColor, [0.55, 0.42, 0.38]));
  const hazeE = asLight(parseColor(adv.hazeColor, [0.43, 0.25, 0.2]));
  const dustE = asLight(parseColor(adv.dustColor, [0.85, 0.82, 0.78]));

  gl.activeTexture(gl.TEXTURE7);
  gl.bindTexture(gl.TEXTURE_2D, ctx.envTex);

  // Field pass
  gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fbo);
  gl.viewport(0, 0, scene.w, scene.h);
  gl.useProgram(ctx.fieldProg);
  setFlowUniforms(uField, p, adv, ph, map, W, H, ctx.pxPerCss);
  gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, ctx.fibTex);
  gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, ctx.bedTex);
  uField.i1("uFib", 3); uField.i1("uBed", 4); uField.f2("uBuf", ctx.bufW, ctx.bufH);

  const fibK = num(adv.fibres, DEFAULT_ADVANCED.fibres, 0, 300) / 100;
  uField.f4("uFibP", flowPos * 0.6, fibK * 18 * Math.pow(184 / nBed, 0.5), fibK * 34 * Math.pow(110 / nFib, 0.5), 1.6 * fringeK);
  uField.f3("uMidE", midE[0], midE[1], midE[2]);

  const atCore = (c: RGB, k: number): RGB => {
    const m = (k * coreE[0]) / Math.max(c[0], c[1], c[2], 1e-3);
    return [c[0] * m, c[1] * m, c[2] * m];
  };
  const k1 = atCore(baseE, 0.8);
  const k2 = atCore(accE, 1);
  const k3 = atCore(vioE, 1);
  uField.f3("uK0", coreE[0], coreE[1], coreE[2]);
  uField.f3("uK1", k1[0], k1[1], k1[2]);
  uField.f3("uK2", k2[0], k2[1], k2[2]);
  uField.f3("uK3", k3[0], k3[1], k3[2]);
  const cool = (k: RGB): RGB => [
    k[0] * 0.25 + coreE[0] * 0.75, k[1] * 0.25 + coreE[1] * 0.75, k[2] * 0.25 + coreE[2] * 0.75,
  ];
  const k2s = cool(k2); const k3s = cool(k3);
  uField.f3("uK2s", k2s[0], k2s[1], k2s[2]);
  uField.f3("uK3s", k3s[0], k3s[1], k3s[2]);

  const nrm = (c: RGB): RGB => {
    const m = Math.max(c[0], c[1], c[2], 1e-3);
    return [c[0] / m, c[1] / m, c[2] / m];
  };
  const hazeAmt = (num(adv.haze, DEFAULT_ADVANCED.haze, 0, 200) / 100) * 1.35;
  const hazeN = nrm(hazeE); const coreN = nrm(coreE); const baseN = nrm(baseE);
  uField.f4("uHazeN", hazeN[0], hazeN[1], hazeN[2], Math.max(hazeE[0], hazeE[1], hazeE[2]) * hazeAmt);
  uField.f3("uCoreN", coreN[0], coreN[1], coreN[2]);
  uField.f3("uBaseN", baseN[0], baseN[1], baseN[2]);
  uField.f2("uField", 0.94 + 0.06 * Math.sin(ph), outScale);
  gl.bindVertexArray(ctx.quadVao);
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  // Additive Glints & Dust
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.bindVertexArray(ctx.emptyVao);

  const cell = Math.max(0.03, num(adv.streakLength, DEFAULT_ADVANCED.streakLength, 5, 60) / 100) * 1.4;
  const NS = Math.max(1, Math.min(64, Math.ceil(RANGE_LEN / cell)));
  gl.useProgram(ctx.glintProg);
  setFlowUniforms(uGlint, p, adv, ph, map, W, H, ctx.pxPerCss);
  uGlint.f4("uGl", NL, NS, RANGE_LEN / NS, RANGE_Y0);
  uGlint.f4("uGl2", RANGE_LEN, flowPos, num(adv.occupancy, DEFAULT_ADVANCED.occupancy, 5, 100) / 100, seed);
  uGlint.f4(
    "uGl3",
    0.45 * num(adv.streakWidth, DEFAULT_ADVANCED.streakWidth, 1, 20),
    3.2 * Math.pow(46 / NL, 0.5),
    num(adv.cyanShare, DEFAULT_ADVANCED.cyanShare, 0, 100) / 100,
    num(adv.violetShare, DEFAULT_ADVANCED.violetShare, 0, 100) / 100,
  );
  uGlint.f4("uGl4", num(adv.flicker, DEFAULT_ADVANCED.flicker, 0, 100) / 100, clock, 0.45 * fringeK, 0.6 * fringeK);
  uGlint.f3("uCoreE", coreE[0], coreE[1], coreE[2]);
  uGlint.f3("uBaseE", k1[0], k1[1], k1[2]);
  uGlint.f3("uAccE", k2[0], k2[1], k2[2]);
  uGlint.f3("uVioE", k3[0], k3[1], k3[2]);
  uGlint.f1("uOut", outScale);
  gl.drawArraysInstanced(gl.TRIANGLES, 0, GLINT_SEG * 6, NL * NS);

  const dustAmt = num(adv.dust, DEFAULT_ADVANCED.dust, 0, 200) / 50;
  if (dustAmt > 0) {
    const zoom = Math.min(3, Math.max(0.03, (map.unit / REF_H) ** 2));
    const nDust = Math.round(DUST_PER_UNIT * RANGE_LEN * Math.min(2, dustAmt) * zoom);
    gl.useProgram(ctx.dustProg);
    setFlowUniforms(uDust, p, adv, ph, map, W, H, ctx.pxPerCss);
    uDust.f4("uDu", RANGE_LEN, flowPos, Math.max(1, 0.75 * ctx.pxPerCss), 1.1 * Math.max(1, dustAmt / 2));
    uDust.f4("uDu2", seed, clock, RANGE_Y0, 0.06);
    uDust.f3("uDustE", dustE[0], dustE[1], dustE[2]);
    uDust.f1("uOut", outScale);
    gl.drawArrays(gl.POINTS, 0, nDust);
  }
  gl.disable(gl.BLEND);

  // Bloom
  const bloomAmt = num(adv.bloom, DEFAULT_ADVANCED.bloom, 0, 200) / 100;
  if (bloomAmt > 0 && q4[0] && q4[1] && q8[0] && q8[1]) {
    gl.activeTexture(gl.TEXTURE0);
    gl.useProgram(ctx.downProg);
    uDown.i1("uSrc", 0);
    gl.bindTexture(gl.TEXTURE_2D, scene.tex);
    uDown.f2("uSrcPx", 1 / scene.w, 1 / scene.h); uDown.f2("uDstRes", q4[0].w, q4[0].h);
    pass(ctx, q4[0], ctx.downProg);
    gl.bindTexture(gl.TEXTURE_2D, q4[0].tex);
    uDown.f2("uSrcPx", 1 / q4[0].w, 1 / q4[0].h); uDown.f2("uDstRes", q8[0].w, q8[0].h);
    pass(ctx, q8[0], ctx.downProg);
    gl.useProgram(ctx.blurProg);
    uBlur.i1("uSrc", 0);
    for (const [pair, sx, sy] of [
      [q4, 1 / q4[0].w, 1 / q4[0].h], [q8, 1 / q8[0].w, 1 / q8[0].h],
    ] as [(Target | null)[], number, number][]) {
      const a = pair[0]; const b = pair[1];
      if (!a || !b) continue;
      uBlur.f2("uDstRes", a.w, a.h);
      gl.bindTexture(gl.TEXTURE_2D, a.tex); uBlur.f2("uStep", sx, 0); pass(ctx, b, ctx.blurProg);
      gl.bindTexture(gl.TEXTURE_2D, b.tex); uBlur.f2("uStep", 0, sy); pass(ctx, a, ctx.blurProg);
    }
  }

  // Composite
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, ctx.bufW, ctx.bufH);
  gl.useProgram(ctx.compProg);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, scene.tex);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, q4[0] ? q4[0].tex : scene.tex);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, q8[0] ? q8[0].tex : scene.tex);
  uComp.i1("uScene", 0); uComp.i1("uBloomA", 1); uComp.i1("uBloomB", 2);
  uComp.f2("uBuf", ctx.bufW, ctx.bufH);
  uComp.f4("uLook", num(adv.exposure, DEFAULT_ADVANCED.exposure, 20, 400) / 140, Math.min(0.9, 0.6 * bloomAmt), 1 / outScale, ctx.pxPerCss);
  const bg = parseColorA(p.background, [0.075, 0.07, 0.07]);
  uComp.f4("uBg", bg.c[0], bg.c[1], bg.c[2], bg.a);
  uComp.f4(
    "uFx",
    (num(adv.grain, DEFAULT_ADVANCED.grain, 0, 100) / 100) * 0.12,
    num(adv.vignette, DEFAULT_ADVANCED.vignette, 0, 100) / 100,
    0.06 * (num(adv.stars, DEFAULT_ADVANCED.stars, 0, 200) / 50),
    clock,
  );
  uComp.f3("uDustE", dustE[0], dustE[1], dustE[2]);
  uComp.f1("uSeed", seed);
  uComp.f1("uLightMode", p.lightMode ? 1 : 0);
  gl.bindVertexArray(ctx.quadVao);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindVertexArray(null);

  if (q && ctx.timerExt) {
    gl.endQuery(ctx.timerExt.TIME_ELAPSED_EXT);
    ctx.queries.push({ q, level: quality });
  }
}
