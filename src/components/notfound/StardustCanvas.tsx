"use client";

import { useEffect, useRef } from "react";

// Stardust "404": the digits are sampled into particles that spring back to
// their home points, scatter from the pointer and from click shockwaves, with a
// violet ring orbiting the "0". No starfield or background fill is drawn: the
// site-wide 3D star background (PortfolioShell → BackgroundCanvas) already
// renders behind this route.

type Props = {
  /** Id of an element whose centre marks where the digits are drawn. Falls
   *  back to the canvas centre when absent. */
  anchorId?: string;
};

const SPRING = 0.012;
const DAMPING = 0.9;
const REPEL_RADIUS = 84;
const REPEL_FORCE = 3.2;
const WAVE_SPEED = 9;
const WAVE_MAX = 320;
const WAVE_BAND = 14;
const WAVE_FORCE = 5;
const RING_COUNT = 90;
const RING_TILT = -0.35;
const RING_SPEED = 0.006;
const SHOOTING_CHANCE = 0.004;
const VIOLET_SHARE = 0.12;
const DPR_CAP = 2;
const RESIZE_DEBOUNCE_MS = 150;

const FALLBACK = {
  cyan: "#00e5ff",
  violet: "#a78bfa",
  white: "#f8fafc",
};

function readColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  // Guard against the shadcn HSL-triplet variables of the same name.
  return /^(#|rgb|hsl\()/i.test(value) ? value : fallback;
}

type Wave = { x: number; y: number; r: number };
type Streak = { x: number; y: number; vx: number; vy: number; life: number };

export default function StardustCanvas({ anchorId }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const colors = {
      cyan: readColor("--accent", FALLBACK.cyan),
      violet: readColor("--violet-s", FALLBACK.violet),
      // No site variable holds #f8fafc (--text is #f1f5f9), so it stays literal.
      white: FALLBACK.white,
    };

    let disposed = false;
    let raf = 0;
    let resizeTimer = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Particle state in flat typed arrays (x, y, vx, vy, home x/y, colour).
    let count = 0;
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let hx = new Float32Array(0);
    let hy = new Float32Array(0);
    let tone = new Uint8Array(0); // 0 white, 1 cyan, 2 violet
    let dot = 2;

    // Ring around the "0".
    let ringCx = 0;
    let ringCy = 0;
    let ringRx = 0;
    let ringRy = 0;
    const ringPhase = new Float32Array(RING_COUNT);
    for (let i = 0; i < RING_COUNT; i += 1) {
      ringPhase[i] = (i / RING_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.05;
    }
    let ringAngle = 0;

    const pointer = { x: 0, y: 0, active: false };
    const waves: Wave[] = [];
    let streak: Streak | null = null;

    const anchorCentre = () => {
      const rect = canvas.getBoundingClientRect();
      const anchor = anchorId ? document.getElementById(anchorId) : null;
      if (!anchor) return { x: width / 2, y: height / 2 };
      const a = anchor.getBoundingClientRect();
      return {
        x: a.left + a.width / 2 - rect.left,
        y: a.top + a.height / 2 - rect.top,
      };
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const { x: cx, y: cy } = anchorCentre();

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      let fontSize = Math.min(width * 0.32, 190);
      octx.font = `800 ${fontSize}px Syne, sans-serif`;
      // Syne 800 is wide: on narrow screens the formula above overflows, so
      // shrink only as far as needed to fit 92% of the width.
      const fitted = octx.measureText("404").width;
      if (fitted > width * 0.92) {
        fontSize *= (width * 0.92) / fitted;
        octx.font = `800 ${fontSize}px Syne, sans-serif`;
      }
      const grid = Math.max(3, Math.round(fontSize / 38));
      dot = Math.max(1.5, grid * 0.55);
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillStyle = "#fff";
      octx.fillText("404", cx, cy);

      // Horizontal extent of the "0" glyph, for colouring and the ring.
      const total = octx.measureText("404").width;
      const four = octx.measureText("4").width;
      const zero = octx.measureText("0").width;
      const zeroLeft = cx - total / 2 + four;
      const zeroRight = zeroLeft + zero;

      const data = octx.getImageData(0, 0, width, height).data;
      const homesX: number[] = [];
      const homesY: number[] = [];
      const tones: number[] = [];
      const top = Math.max(0, Math.floor(cy - fontSize));
      const bottom = Math.min(height, Math.ceil(cy + fontSize));
      for (let y = top; y < bottom; y += grid) {
        for (let x = 0; x < width; x += grid) {
          if (data[(y * width + x) * 4 + 3] > 128) {
            homesX.push(x);
            homesY.push(y);
            if (x >= zeroLeft && x <= zeroRight) tones.push(1);
            else tones.push(Math.random() < VIOLET_SHARE ? 2 : 0);
          }
        }
      }

      count = homesX.length;
      px = new Float32Array(count);
      py = new Float32Array(count);
      vx = new Float32Array(count);
      vy = new Float32Array(count);
      hx = Float32Array.from(homesX);
      hy = Float32Array.from(homesY);
      tone = Uint8Array.from(tones);
      for (let i = 0; i < count; i += 1) {
        if (reduceMotion) {
          px[i] = hx[i];
          py[i] = hy[i];
        } else {
          // Start scattered so the digits gather on load.
          px[i] = Math.random() * width;
          py[i] = Math.random() * height;
        }
      }

      ringCx = (zeroLeft + zeroRight) / 2;
      ringCy = cy;
      ringRx = Math.min(width * 0.13, 85);
      ringRy = 0.28 * ringRx;
    };

    const tick = () => {
      for (let i = 0; i < count; i += 1) {
        let ax = (hx[i] - px[i]) * SPRING;
        let ay = (hy[i] - py[i]) * SPRING;

        if (pointer.active) {
          const dx = px[i] - pointer.x;
          const dy = py[i] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < REPEL_RADIUS * REPEL_RADIUS && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / REPEL_RADIUS) * REPEL_FORCE;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
        }

        for (let w = 0; w < waves.length; w += 1) {
          const wave = waves[w];
          const dx = px[i] - wave.x;
          const dy = py[i] - wave.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const gap = Math.abs(d - wave.r);
          if (gap < WAVE_BAND && d > 0.01) {
            const f = (1 - gap / WAVE_BAND) * WAVE_FORCE * (1 - wave.r / WAVE_MAX);
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
        }

        vx[i] = (vx[i] + ax) * DAMPING;
        vy[i] = (vy[i] + ay) * DAMPING;
        px[i] += vx[i];
        py[i] += vy[i];
      }

      for (let w = waves.length - 1; w >= 0; w -= 1) {
        waves[w].r += WAVE_SPEED;
        if (waves[w].r > WAVE_MAX) waves.splice(w, 1);
      }

      ringAngle += RING_SPEED;

      if (streak) {
        streak.x += streak.vx;
        streak.y += streak.vy;
        streak.life -= 1;
        if (streak.life <= 0) streak = null;
      } else if (Math.random() < SHOOTING_CHANCE) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        streak = {
          x: dir > 0 ? Math.random() * width * 0.5 : width * (0.5 + Math.random() * 0.5),
          y: Math.random() * (height / 3) * 0.6,
          vx: dir * (9 + Math.random() * 5),
          vy: 2.5 + Math.random() * 1.5,
          life: 42,
        };
      }
    };

    const drawRing = (back: boolean) => {
      const cos = Math.cos(RING_TILT);
      const sin = Math.sin(RING_TILT);
      ctx.fillStyle = colors.violet;
      ctx.globalAlpha = back ? 0.3 : 0.9;
      const size = Math.max(1.5, dot * 0.85);
      for (let i = 0; i < RING_COUNT; i += 1) {
        const t = ringPhase[i] + ringAngle;
        const s = Math.sin(t);
        // Upper half of the ellipse (s < 0) sits behind the digits.
        if (back !== s < 0) continue;
        const ex = ringRx * Math.cos(t);
        const ey = ringRy * s;
        const x = ringCx + ex * cos - ey * sin;
        const y = ringCy + ex * sin + ey * cos;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      drawRing(true);

      const palette = [colors.white, colors.cyan, colors.violet];
      const half = dot / 2;
      for (let c = 0; c < 3; c += 1) {
        ctx.fillStyle = palette[c];
        for (let i = 0; i < count; i += 1) {
          if (tone[i] !== c) continue;
          const speed = Math.abs(vx[i]) + Math.abs(vy[i]);
          ctx.globalAlpha = Math.max(0.35, 0.95 - speed * 0.05);
          ctx.fillRect(px[i] - half, py[i] - half, dot, dot);
        }
      }

      drawRing(false);

      for (const wave of waves) {
        ctx.globalAlpha = 0.55 * (1 - wave.r / WAVE_MAX);
        ctx.strokeStyle = colors.cyan;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (streak) {
        const len = 6;
        const tailX = streak.x - streak.vx * len;
        const tailY = streak.y - streak.vy * len;
        const grad = ctx.createLinearGradient(tailX, tailY, streak.x, streak.y);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(1, "rgba(255,255,255,0.9)");
        ctx.globalAlpha = Math.min(1, streak.life / 12);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(streak.x, streak.y);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    const loop = () => {
      tick();
      draw();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduceMotion || raf || disposed) return;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const toLocal = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      return { x, y, inside };
    };

    const onPointerMove = (event: PointerEvent) => {
      const p = toLocal(event);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.active = p.inside;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (target?.closest("a, button, input, textarea, select")) return;
      const p = toLocal(event);
      if (!p.inside) return;
      waves.push({ x: p.x, y: p.y, r: 0 });
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") stop();
      else start();
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (disposed) return;
        build();
        if (reduceMotion) draw();
      }, RESIZE_DEBOUNCE_MS);
    };

    const init = () => {
      if (disposed) return;
      build();
      draw();
      if (reduceMotion) return;
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      document.addEventListener("visibilitychange", onVisibility);
      if (document.visibilityState === "visible") start();
    };

    window.addEventListener("resize", onResize);
    document.fonts
      .load("800 100px Syne")
      .catch(() => undefined)
      .then(init);

    return () => {
      disposed = true;
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [anchorId]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="stardust-canvas"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
