"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { introPlaying, onIntroDone, REDUCED_MOTION_QUERY } from "@/lib/intro";
import { jetbrainsMono } from "@/lib/fonts";

/** Luminance grid: one hex digit (0–f) per cell, `rows` strings of `cols` characters. */
type Grid = { cols: number; rows: number; aspect: number; data: string[] };

type Particle = {
  tx: number; // home position
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  v: number; // cell brightness 0..1
  ch: 0 | 1; // digit shown
  heat: number; // 0..1, above 0.35 draws persimmon
  delay: number; // seconds after start before it flies home
};

const INK_RGB = "23,38,42";
const ACCENT_RGB = "232,90,30";
const SIZE_STEPS = 8;
const MIN_LUMINANCE = 0.13;
const SPRING = 0.075;
const DAMPING = 0.78;
const SWEEP_AFTER = 2.2;
const SWEEP_PERIOD = 5.5;

type Props = {
  alt: string;
  /** The still, shown until the canvas is live (and always with reduced motion). */
  src: string;
  width: number;
  height: number;
  /** The luminance grid the digits are drawn from. */
  grid: string;
  /** object-position of the cover crop, as fractions: the canvas uses the same crop. */
  position?: readonly [number, number];
  sizes?: string;
};

/**
 * The binary portrait, from the "Nitin Khatri Portfolio" artifact: the plate redrawn as thousands of
 * 0s and 1s on a canvas, cropped like the still (object-fit: cover). When the plate first comes into
 * view (and the loader has finished) the digits fly in and assemble; a persimmon scan line then sweeps
 * across every few seconds, flipping the digits it passes. The cursor pushes the digits aside and heats
 * them persimmon; they spring back home when it leaves. Reduced motion keeps the still image.
 */
export function BinaryPortrait({ alt, src, width, height, grid, position = [0.5, 0.5], sizes = "50vw" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [px, py] = position;

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const font = jetbrainsMono.style.fontFamily;
    const pointer = { x: -9999, y: -9999, on: false };
    let data: Grid | null = null;
    let particles: Particle[] = [];
    let sprites: HTMLCanvasElement[][][] = []; // [digit][hot][sizeStep]
    let cell = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let frame = 0;
    let disposed = false;
    let visible = false;
    let started = false;
    let startTime = 0;

    const buildSprites = () => {
      sprites = [0, 1].map((digit) =>
        [INK_RGB, ACCENT_RGB].map((rgb) =>
          Array.from({ length: SIZE_STEPS }, (_, step) => {
            const size = (0.45 + (step / (SIZE_STEPS - 1)) * 0.95) * cell * dpr;
            const sprite = document.createElement("canvas");
            sprite.width = Math.ceil(size * 0.8) + 2;
            sprite.height = Math.ceil(size * 1.1) + 2;
            const s = sprite.getContext("2d");
            if (s) {
              s.font = `500 ${size}px ${font}, ui-monospace, monospace`;
              s.textAlign = "center";
              s.textBaseline = "middle";
              s.fillStyle = `rgb(${rgb})`;
              s.fillText(String(digit), sprite.width / 2, sprite.height / 2 + 1);
            }
            return sprite;
          }),
        ),
      );
    };

    // Lay the grid out with the same cover crop as the still, and (re)place every digit's home.
    const layout = () => {
      const g = data;
      if (!g) return;
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      if (!w || !h) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cell = Math.max(w / g.cols, h / (g.rows * g.aspect));
      const rowH = cell * g.aspect;
      const offX = (w - g.cols * cell) * px;
      const offY = (h - g.rows * rowH) * py;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const first = particles.length === 0;
      const next: Particle[] = [];
      g.data.forEach((row, r) => {
        const ty = offY + (r + 0.5) * rowH;
        if (ty < -rowH || ty > h + rowH) return;
        for (let c = 0; c < row.length; c++) {
          const v = parseInt(row[c], 16) / 15;
          if (v < MIN_LUMINANCE) continue;
          const tx = offX + (c + 0.5) * cell;
          if (tx < -cell || tx > w + cell) continue;
          const prev = particles[next.length];
          const angle = Math.random() * Math.PI * 2;
          const radius = (0.6 + Math.random() * 0.9) * Math.max(w, h);
          next.push({
            tx,
            ty,
            x: first || !prev ? w / 2 + Math.cos(angle) * radius : prev.x,
            y: first || !prev ? h / 2 + Math.sin(angle) * radius : prev.y,
            vx: 0,
            vy: 0,
            v,
            ch: Math.random() < 0.5 ? 0 : 1,
            heat: 0,
            delay: (r / g.rows) * 0.9 + Math.random() * 0.5,
          });
        }
      });
      particles = next;
      buildSprites();
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible || !data || !w) return;
      const t = started ? (now - startTime) / 1000 : -1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const sweep = t > SWEEP_AFTER ? ((t - SWEEP_AFTER) % SWEEP_PERIOD) / SWEEP_PERIOD : -1;
      const sweepX = sweep >= 0 ? -w * 0.08 + sweep * w * 1.16 : -9999;
      const repel = Math.max(70, w * 0.16);

      for (const p of particles) {
        if (t >= p.delay) {
          let ax = (p.tx - p.x) * SPRING;
          let ay = (p.ty - p.y) * SPRING;
          if (pointer.on) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < repel * repel) {
              const d = Math.sqrt(d2) || 1;
              const push = (1 - d / repel) * 9;
              ax += (dx / d) * push;
              ay += (dy / d) * push;
              p.heat = Math.max(p.heat, 0.7);
            }
          }
          p.vx = (p.vx + ax) * DAMPING;
          p.vy = (p.vy + ay) * DAMPING;
          p.x += p.vx;
          p.y += p.vy;
        }
        if (Math.abs(p.x - sweepX) < cell * 1.6) {
          p.heat = 1;
          if (Math.random() < 0.5) p.ch = p.ch ? 0 : 1;
        }
        if (Math.random() < 0.004) p.ch = p.ch ? 0 : 1;
        p.heat *= 0.955;

        const step = Math.min(SIZE_STEPS - 1, Math.floor(p.v * SIZE_STEPS));
        const sprite = sprites[p.ch][p.heat > 0.35 ? 1 : 0][step];
        const sw = sprite.width / dpr;
        const sh = sprite.height / dpr;
        ctx.globalAlpha = Math.min(1, 0.32 + p.v * 0.8 + p.heat * 0.3);
        ctx.drawImage(sprite, p.x - sw / 2, p.y - sh / 2, sw, sh);
      }

      ctx.globalAlpha = 1;
      if (sweepX > -w && sweepX < w * 1.1) {
        // The scan line, with a small playhead on top.
        ctx.fillStyle = `rgba(${ACCENT_RGB},0.85)`;
        ctx.fillRect(sweepX, 0, 1.5, h);
        ctx.beginPath();
        ctx.moveTo(sweepX - 6, 0);
        ctx.lineTo(sweepX + 7.5, 0);
        ctx.lineTo(sweepX + 0.75, 9);
        ctx.closePath();
        ctx.fill();
      }
    };

    // Assemble the first time the plate is on screen and the loader is out of the way.
    const maybeStart = () => {
      if (started || !visible || !data || introPlaying()) return;
      started = true;
      startTime = performance.now();
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.on = true;
    };
    const onLeave = () => {
      pointer.on = false;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        maybeStart();
      },
      { rootMargin: "80px" },
    );
    const ro = new ResizeObserver(() => layout());
    const offIntro = onIntroDone(maybeStart);

    // Wait for the mono face too, so the digit sprites are never drawn in a fallback font.
    Promise.all([
      fetch(grid).then((r) => r.json() as Promise<Grid>),
      document.fonts?.load(`500 16px ${font}`).catch(() => undefined),
    ])
      .then(([g]) => {
        if (disposed) return;
        data = g;
        layout();
        setLive(true);
        io.observe(wrap);
        ro.observe(wrap);
        frame = requestAnimationFrame(draw);
      })
      .catch(() => {
        // Keep the still image.
      });
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      offIntro();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [grid, px, py]);

  return (
    <div ref={wrapRef} className={live ? "binary is-live" : "binary"}>
      <Image
        className="binary__still"
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        preload
        style={{ objectPosition: `${px * 100}% ${py * 100}%` }}
      />
      <canvas ref={canvasRef} className="binary__canvas" aria-hidden="true" />
    </div>
  );
}
