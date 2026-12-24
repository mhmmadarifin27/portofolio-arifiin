import {
  ENV_U,
  ENV_Y,
  FLOW_COEF,
  MAX_PIXELS,
  QUALITY_LEVELS,
  type Target,
} from "./lumenConfig";
import { envData } from "./lumenMath";
import {
  BLUR_FS,
  COMP_FS,
  DOWN_FS,
  DUST_FS,
  DUST_VS,
  FIELD_FS,
  GLINT_FS,
  GLINT_VS,
  QUAD_VS,
} from "./lumenShaders";

export function compile(gl: WebGL2RenderingContext, vs: string, fs: string): WebGLProgram {
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) throw new Error("createShader failed");
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      const log = gl.getShaderInfoLog(s) || "shader compile failed";
      gl.deleteShader(s);
      throw new Error(log);
    }
    return s;
  };
  const p = gl.createProgram();
  if (!p) throw new Error("createProgram failed");
  const v = sh(gl.VERTEX_SHADER, vs);
  const f = sh(gl.FRAGMENT_SHADER, fs);
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.bindAttribLocation(p, 0, "aPos");
  gl.linkProgram(p);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
    throw new Error(gl.getProgramInfoLog(p) || "link failed");
  }
  return p;
}

export class Uniforms {
  private loc = new Map<string, WebGLUniformLocation | null>();
  private last = new Map<string, Float64Array>();
  constructor(private gl: WebGL2RenderingContext, private prog: WebGLProgram) {}
  private get(name: string) {
    let l = this.loc.get(name);
    if (l === undefined) {
      l = this.gl.getUniformLocation(this.prog, name);
      this.loc.set(name, l);
    }
    return l;
  }
  private changed(name: string, a: number, b = 0, c = 0, d = 0) {
    let v = this.last.get(name);
    if (!v) { v = new Float64Array([NaN, NaN, NaN, NaN]); this.last.set(name, v); }
    if (v[0] === a && v[1] === b && v[2] === c && v[3] === d) return false;
    v[0] = a; v[1] = b; v[2] = c; v[3] = d;
    return true;
  }
  f1(n: string, a: number) { if (this.changed(n, a)) this.gl.uniform1f(this.get(n), a); }
  f2(n: string, a: number, b: number) { if (this.changed(n, a, b)) this.gl.uniform2f(this.get(n), a, b); }
  f3(n: string, a: number, b: number, c: number) { if (this.changed(n, a, b, c)) this.gl.uniform3f(this.get(n), a, b, c); }
  f4(n: string, a: number, b: number, c: number, d: number) { if (this.changed(n, a, b, c, d)) this.gl.uniform4f(this.get(n), a, b, c, d); }
  i1(n: string, a: number) { if (this.changed(n, a, -1)) this.gl.uniform1i(this.get(n), a); }
  v4(n: string, data: Float32Array) { if (this.changed(n, -7, data.length)) this.gl.uniform4fv(this.get(n), data); }
}

export interface LumenGlContext {
  gl: WebGL2RenderingContext;
  glintProg: WebGLProgram;
  dustProg: WebGLProgram;
  downProg: WebGLProgram;
  blurProg: WebGLProgram;
  compProg: WebGLProgram;
  fieldProg: WebGLProgram;
  uGlint: Uniforms;
  uDust: Uniforms;
  uDown: Uniforms;
  uBlur: Uniforms;
  uComp: Uniforms;
  uField: Uniforms;
  quadVao: WebGLVertexArrayObject | null;
  emptyVao: WebGLVertexArrayObject | null;
  envTex: WebGLTexture | null;
  fibTex: WebGLTexture | null;
  bedTex: WebGLTexture | null;
  fibKey: string;
  scene: Target | null;
  q4: (Target | null)[];
  q8: (Target | null)[];
  floatOK: boolean;
  packedOK: boolean;
  bufW: number;
  bufH: number;
  pxPerCss: number;
  timerExt: { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null;
  queries: { q: WebGLQuery; level: number }[];
}

function makeTarget(ctx: LumenGlContext, w: number, h: number, float: boolean): Target | null {
  const { gl } = ctx;
  const tex = gl.createTexture();
  const fbo = gl.createFramebuffer();
  if (!tex || !fbo) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  if (float && ctx.packedOK) {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R11F_G11F_B10F, w, h, 0, gl.RGB, gl.HALF_FLOAT, null);
  } else {
    gl.texImage2D(
      gl.TEXTURE_2D, 0, float ? gl.RGBA16F : gl.RGBA8, w, h, 0,
      gl.RGBA, float ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null,
    );
  }
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  if (!ok) {
    gl.deleteTexture(tex);
    gl.deleteFramebuffer(fbo);
    if (float && ctx.packedOK) {
      ctx.packedOK = false;
      return makeTarget(ctx, w, h, float);
    }
    return null;
  }
  return { tex, fbo, w, h };
}

function dropTarget(gl: WebGL2RenderingContext, t: Target | null) {
  if (!t) return;
  gl.deleteTexture(t.tex);
  gl.deleteFramebuffer(t.fbo);
}

export function initLumenGl(canvas: HTMLCanvasElement): LumenGlContext | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true, antialias: false, depth: false, stencil: false,
    premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: "low-power",
  });
  if (!gl) return null;
  let glintProg: WebGLProgram; let dustProg: WebGLProgram; let downProg: WebGLProgram;
  let blurProg: WebGLProgram; let compProg: WebGLProgram; let fieldProg: WebGLProgram;
  try {
    glintProg = compile(gl, GLINT_VS, GLINT_FS);
    dustProg = compile(gl, DUST_VS, DUST_FS);
    downProg = compile(gl, QUAD_VS, DOWN_FS);
    blurProg = compile(gl, QUAD_VS, BLUR_FS);
    compProg = compile(gl, QUAD_VS, COMP_FS);
    fieldProg = compile(gl, QUAD_VS, FIELD_FS);
  } catch {
    return null;
  }
  const uGlint = new Uniforms(gl, glintProg);
  const uDust = new Uniforms(gl, dustProg);
  const uDown = new Uniforms(gl, downProg);
  const uBlur = new Uniforms(gl, blurProg);
  const uComp = new Uniforms(gl, compProg);
  const uField = new Uniforms(gl, fieldProg);
  const floatOK =
    !!gl.getExtension("EXT_color_buffer_float") ||
    !!gl.getExtension("EXT_color_buffer_half_float");
  gl.getExtension("OES_texture_float_linear");
  const timerExt = gl.getExtension("EXT_disjoint_timer_query_webgl2") as LumenGlContext["timerExt"];

  const quad = gl.createBuffer();
  const quadVao = gl.createVertexArray();
  gl.bindVertexArray(quadVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const emptyVao = gl.createVertexArray();
  gl.bindVertexArray(null);

  const envTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, envTex);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, ENV_U, ENV_Y, 0, gl.RED, gl.UNSIGNED_BYTE, envData());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const fibTex = gl.createTexture();
  const bedTex = gl.createTexture();
  for (const t of [fibTex, bedTex]) {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  }
  for (const [u, prog] of [
    [uGlint, glintProg], [uDust, dustProg], [uField, fieldProg],
  ] as [Uniforms, WebGLProgram][]) {
    gl.useProgram(prog);
    u.v4("uFc", FLOW_COEF);
  }
  return {
    gl, glintProg, dustProg, downProg, blurProg, compProg, fieldProg,
    uGlint, uDust, uDown, uBlur, uComp, uField,
    quadVao, emptyVao, envTex, fibTex, bedTex, fibKey: "",
    scene: null, q4: [null, null], q8: [null, null],
    floatOK, packedOK: true, bufW: 0, bufH: 0, pxPerCss: 1,
    timerExt, queries: [],
  };
}

export function resizeLumenTargets(
  ctx: LumenGlContext,
  canvas: HTMLCanvasElement,
  W: number,
  H: number,
  shown: number,
  quality: number,
) {
  if (W <= 0 || H <= 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let k = dpr * shown * QUALITY_LEVELS[quality];
  const px = W * H * k * k;
  if (px > MAX_PIXELS) k *= Math.sqrt(MAX_PIXELS / px);
  const bw = Math.max(1, Math.round(W * k));
  const bh = Math.max(1, Math.round(H * k));
  ctx.pxPerCss = bw / W;
  if (bw === ctx.bufW && bh === ctx.bufH && ctx.scene) return;
  ctx.bufW = bw;
  ctx.bufH = bh;
  canvas.width = bw;
  canvas.height = bh;
  for (const t of [ctx.scene, ctx.q4[0], ctx.q4[1], ctx.q8[0], ctx.q8[1]]) {
    dropTarget(ctx.gl, t);
  }
  ctx.scene = makeTarget(ctx, bw, bh, ctx.floatOK);
  if (!ctx.scene && ctx.floatOK) {
    ctx.floatOK = false;
    ctx.scene = makeTarget(ctx, bw, bh, false);
  }
  const w4 = Math.max(1, Math.ceil(bw / 4));
  const h4 = Math.max(1, Math.ceil(bh / 4));
  const w8 = Math.max(1, Math.ceil(bw / 8));
  const h8 = Math.max(1, Math.ceil(bh / 8));
  ctx.q4[0] = makeTarget(ctx, w4, h4, ctx.floatOK);
  ctx.q4[1] = makeTarget(ctx, w4, h4, ctx.floatOK);
  ctx.q8[0] = makeTarget(ctx, w8, h8, ctx.floatOK);
  ctx.q8[1] = makeTarget(ctx, w8, h8, ctx.floatOK);
}

export function disposeLumenGl(ctx: LumenGlContext | null) {
  if (!ctx) return;
  const { gl } = ctx;
  for (const t of [ctx.scene, ctx.q4[0], ctx.q4[1], ctx.q8[0], ctx.q8[1]]) dropTarget(gl, t);
  for (const pr of [ctx.glintProg, ctx.dustProg, ctx.downProg, ctx.blurProg, ctx.compProg, ctx.fieldProg]) {
    gl.deleteProgram(pr);
  }
  if (ctx.envTex) gl.deleteTexture(ctx.envTex);
  if (ctx.fibTex) gl.deleteTexture(ctx.fibTex);
  if (ctx.bedTex) gl.deleteTexture(ctx.bedTex);
}
