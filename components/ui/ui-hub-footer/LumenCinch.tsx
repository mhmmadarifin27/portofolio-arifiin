"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CLOCK_RUSH,
  DEFAULT_ADVANCED,
  DEFAULT_PLACEMENT,
  DEFAULTS,
  FLOW_RATE,
  HOVER_IN,
  HOVER_OUT,
  HOVER_RUSH,
  LIGHT_OFF,
  LIGHT_ON,
  LIGHT_REACH,
  QUALITY_LEVELS,
  REF_ASPECT,
  REF_H,
  REF_W,
  SMOOTH_FLOW_PX,
  TILT_PERSPECTIVE,
  type Advanced,
  type FrameMap,
  type LumenCinchProps,
  type Shape,
} from "./lumenConfig";
import {
  disposeLumenGl,
  initLumenGl,
  resizeLumenTargets,
  type LumenGlContext,
} from "./lumenGl";
import { envData, frameToWorld, lightAt, num, sameProps, shapeOf } from "./lumenMath";
import { renderLumenFrame } from "./lumenRender";

export function LumenCinch(props: LumenCinchProps) {
  const { background = DEFAULTS.background, style } = props;
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef(props);
  const wakeRef = useRef<() => void>(() => {});
  const [gpu, setGpu] = useState(false);

  useEffect(() => {
    propsRef.current = props;
    wakeRef.current();
  });

  useEffect(() => {
    const rootEl = rootRef.current;
    const canvasEl = canvasRef.current;
    if (!rootEl || !canvasEl) return;
    const root: HTMLDivElement = rootEl;
    const canvas: HTMLCanvasElement = canvasEl;

    let ctx: LumenGlContext | null = null;
    let lost = false;
    let W = 0;
    let H = 0;
    let shown = 1;
    let quality = 0;
    let resizePending = true;

    const measureShown = (): boolean => {
      if (W <= 0) return false;
      const r = root.getBoundingClientRect();
      const s = Math.min(2, Math.max(1, r.width / W));
      if (Math.abs(s - shown) / shown > 0.05) {
        shown = s;
        return true;
      }
      return false;
    };

    const map: FrameMap = { unit: 1, cx: 0, cy: 0, ca: 1, sa: 0, tilt: 0, persp: 1 };
    const updateMap = (p: LumenCinchProps) => {
      const pl = { ...DEFAULT_PLACEMENT, ...p.placement };
      const S = Math.min(H, W / REF_ASPECT);
      map.unit = S * (num(p.scale, DEFAULTS.scale, 10, 300) / 100);
      map.cx = W / 2 + (num(pl.x, 0, -50, 50) / 100) * W;
      map.cy = H / 2 + (num(pl.y, 0, -50, 50) / 100) * H;
      const ang = (num(pl.angle, 0, -180, 180) * Math.PI) / 180;
      map.ca = Math.cos(ang);
      map.sa = Math.sin(ang);
      map.tilt = (num(pl.tilt, 0, -80, 80) * Math.PI) / 180;
      map.persp = TILT_PERSPECTIVE * Math.max(W, H, 1);
    };
    const shapeTmp: Shape = [0, 0, 0, 0];

    let ptrInside = false;
    let ptrClientX = 0;
    let ptrClientY = 0;
    let ptrMoved = false;
    let ptrU = 0.5;
    let ptrV = 0.5;
    let hover = 0;
    let hoverVel = 0;
    let hoverTarget = 0;

    let raf = 0;
    let running = false;
    let visible = true;
    let clock = 0;
    let flowPos = 0;
    let lastTick = -1;
    let due = 0;
    let lastDrawAt = 0;
    let lastRate = 0;
    let dirty = true;
    let lastProps: LumenCinchProps | null = null;
    let lateEma = 1;
    let gpuEma = 0;
    let goodFor = 0;
    let slowFor = 0;
    let banUntil = 0;
    let drawn = 0;
    let painted = false;
    let measuredAt = 0;
    let warm = 0;

    const draw = () => {
      if (!ctx || lost || W <= 0 || H <= 0) return;
      if (resizePending) {
        resizePending = false;
        resizeLumenTargets(ctx, canvas, W, H, shown, quality);
      }
      const p = propsRef.current;
      updateMap(p);
      renderLumenFrame(ctx, p, map, W, H, clock, flowPos, quality);
      drawn++;
      if (!painted) {
        painted = true;
        setGpu(true);
      }
    };

    const pollQueries = () => {
      if (!ctx || !ctx.timerExt) return;
      const { gl, timerExt, queries } = ctx;
      const disjoint = gl.getParameter(timerExt.GPU_DISJOINT_EXT);
      while (queries.length) {
        const { q, level } = queries[0];
        if (!gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) break;
        const ms = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6;
        gl.deleteQuery(q);
        queries.shift();
        if (!disjoint && level === quality && warm > 30) {
          gpuEma = gpuEma ? gpuEma * 0.9 + ms * 0.1 : ms;
        }
      }
    };

    const paceOf = (p: LumenCinchProps) => num(p.speed, DEFAULTS.speed, 0, 100) / 50;
    const rushOf = (adv: Advanced) =>
      HOVER_RUSH * (num(adv.hover, DEFAULT_ADVANCED.hover, 0, 100) / 100) * hover;

    const wantRate = (p: LumenCinchProps) => {
      const adv = { ...DEFAULT_ADVANCED, ...p.advanced };
      const spd = paceOf(p) * (1 + rushOf(adv));
      if (spd <= 0) return 0;
      if (hover !== hoverTarget) return 60;
      const flowPx =
        FLOW_RATE * (num(adv.flowSpeed, DEFAULT_ADVANCED.flowSpeed, 0, 200) / 100) * spd * map.unit;
      return flowPx > SMOOTH_FLOW_PX ? 60 : 30;
    };

    const adaptQuality = (now: number, period: number, dt: number) => {
      if (period <= 0 || warm < 30 || dt <= 0 || dt > 0.25) return;
      const late = (dt * 1000) / period;
      lateEma = lateEma * 0.9 + late * 0.1;
      const gpuShare = ctx?.timerExt ? gpuEma / period : late;
      if (lateEma > 1.3 && gpuShare > 0.6) { slowFor += dt; goodFor = 0; }
      else { slowFor = 0; goodFor += dt; }
      if (slowFor > 0.5 && quality < QUALITY_LEVELS.length - 1) {
        quality++; slowFor = goodFor = 0; banUntil = now + 4000; gpuEma = 0; resizePending = true;
      } else if (
        goodFor > 4 && quality > 0 && now > banUntil && hover === hoverTarget &&
        (!ctx?.timerExt || gpuEma < period * 0.45)
      ) {
        quality--; goodFor = 0; gpuEma = 0; banUntil = now + 8000; resizePending = true;
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!running) return;
      const dt = lastTick < 0 ? 1 / 60 : Math.min(0.1, (now - lastTick) / 1000);
      lastTick = now;
      const p = propsRef.current;
      const adv = { ...DEFAULT_ADVANCED, ...p.advanced };
      const spd = paceOf(p);
      const rush = rushOf(adv);
      clock = (clock + dt * spd * (1 + CLOCK_RUSH * rush)) % 36000;
      flowPos =
        (flowPos +
          dt * spd * (1 + rush) * FLOW_RATE *
            (num(adv.flowSpeed, DEFAULT_ADVANCED.flowSpeed, 0, 200) / 100)) % 3600;

      if (ptrMoved) {
        ptrMoved = false;
        const r = root.getBoundingClientRect();
        if (
          r.width <= 0 || r.height <= 0 ||
          ptrClientX < r.left || ptrClientX >= r.right ||
          ptrClientY < r.top || ptrClientY >= r.bottom
        ) {
          ptrInside = false;
        } else {
          ptrU = (ptrClientX - r.left) / r.width;
          ptrV = (ptrClientY - r.top) / r.height;
        }
      }

      updateMap(p);
      let onLight = false;
      if (ptrInside && W > 0 && H > 0) {
        const sh = shapeOf(
          p, adv,
          (2 * Math.PI * clock) / (num(adv.breathePeriod, DEFAULT_ADVANCED.breathePeriod, 500, 30000) / 1000),
          shapeTmp,
        );
        const [wx, wy] = frameToWorld(map, ptrU * W, ptrV * H);
        const env = envData();
        const R = LIGHT_REACH;
        const e = Math.max(
          lightAt(env, sh, wx, wy), lightAt(env, sh, wx - R, wy),
          lightAt(env, sh, wx + R, wy), lightAt(env, sh, wx, wy - R), lightAt(env, sh, wx, wy + R),
        );
        onLight = e > (hoverTarget > 0 ? LIGHT_OFF : LIGHT_ON);
      }
      hoverTarget = onLight ? 1 : 0;
      const wh = 4.74 / (hoverTarget > hover ? HOVER_IN : HOVER_OUT);
      const steps = Math.ceil(dt * 240);
      const h = steps > 0 ? dt / steps : 0;
      for (let i = 0; i < steps; i++) {
        hoverVel += (wh * wh * (hoverTarget - hover) - 2 * wh * hoverVel) * h;
        hover += hoverVel * h;
      }
      if (hover > 1) { hover = 1; hoverVel = Math.min(hoverVel, 0); }
      else if (hover < 0) { hover = 0; hoverVel = Math.max(hoverVel, 0); }
      if (Math.abs(hoverTarget - hover) < 0.001 && Math.abs(hoverVel) < 0.01) {
        hover = hoverTarget; hoverVel = 0;
      }

      if (!sameProps(p, lastProps)) { lastProps = p; dirty = true; }
      const rate = wantRate(p);
      const period = rate > 0 ? 1000 / rate : 0;
      if (rate > 0 && due > now + period) due = now + period;
      let doDraw = dirty;
      if (!doDraw && rate > 0 && now >= due - 3) doDraw = true;
      if (rate === 0 && lastRate > 0) doDraw = true;
      lastRate = rate;
      if (doDraw) {
        if (rate > 0) { due += period; if (due < now - period) due = now + period; }
        pollQueries();
        adaptQuality(now, period, lastDrawAt > 0 ? (now - lastDrawAt) / 1000 : 0);
        lastDrawAt = now;
        draw();
        dirty = false;
        warm++;
      }
      if (drawn - measuredAt >= 30) {
        measuredAt = drawn;
        if (measureShown()) resizePending = true;
      }
      if (rate > 0 || dirty) raf = requestAnimationFrame(tick);
      else { running = false; lastTick = -1; lastDrawAt = 0; }
    };

    const start = () => {
      if (running || !visible || lost || !ctx) return;
      running = true; lastTick = -1; due = 0;
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      dirty = true;
      if (running || !visible || lost || !ctx) return;
      running = true; lastTick = -1; due = 0;
      raf = requestAnimationFrame(tick);
    };
    wakeRef.current = () => { if (!sameProps(propsRef.current, lastProps)) wake(); };

    const onPageMove = (e: PointerEvent) => {
      ptrClientX = e.clientX; ptrClientY = e.clientY;
      ptrMoved = true; ptrInside = true; start();
    };
    const onLeave = () => { if (!ptrInside) return; ptrInside = false; start(); };
    const onPageOut = (e: MouseEvent) => { if (!e.relatedTarget) onLeave(); };
    window.addEventListener("pointermove", onPageMove, { passive: true, capture: true });
    document.addEventListener("mouseout", onPageOut);
    window.addEventListener("blur", onLeave);

    const ro = new ResizeObserver((entries) => {
      const cr = entries[entries.length - 1].contentRect;
      W = cr.width; H = cr.height;
      measureShown(); resizePending = true; draw(); wake();
    });
    ro.observe(root);

    const io =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver((entries) => {
            visible = entries[entries.length - 1].isIntersecting && document.visibilityState !== "hidden";
            if (visible) wake();
          })
        : null;
    io?.observe(root);

    const onVis = () => { visible = document.visibilityState !== "hidden"; if (visible) wake(); };
    document.addEventListener("visibilitychange", onVis);

    const onLost = (e: Event) => {
      e.preventDefault(); lost = true; painted = false; setGpu(false);
      running = false; if (raf) cancelAnimationFrame(raf); raf = 0;
    };
    const onRestored = () => {
      lost = false;
      ctx = initLumenGl(canvas);
      if (ctx) { resizePending = true; wake(); }
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    ctx = initLumenGl(canvas);
    if (ctx) {
      const r = root.getBoundingClientRect();
      W = root.clientWidth || r.width;
      H = root.clientHeight || r.height;
      measureShown(); resizePending = true; wake();
    }

    return () => {
      running = false; if (raf) cancelAnimationFrame(raf);
      wakeRef.current = () => {};
      ro.disconnect(); io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPageMove, { capture: true });
      document.removeEventListener("mouseout", onPageOut);
      window.removeEventListener("blur", onLeave);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      disposeLumenGl(ctx);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      style={{
        position: "relative", width: "100%", height: "100%",
        aspectRatio: `${REF_W} / ${REF_H}`, ...style,
        overflow: "hidden", background: gpu ? undefined : background, touchAction: "pan-y",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          display: "block", pointerEvents: "none",
        }}
      />
    </div>
  );
}
