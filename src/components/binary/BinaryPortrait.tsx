"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { jetbrainsMono } from "@/lib/fonts";
import { prefersReducedMotion } from "@/lib/motion";

/** Luminance grid: one hex digit (0–f) per cell, `rows` strings of `cols` characters. */
type Grid = { cols: number; rows: number; aspect: number; data: string[] };

type Particle = {
  tx: number; // target (home) position
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  v: number; // cell brightness 0..1
  ch: 0 | 1; // digit shown
  heat: number; // 0..1, > 0.35 renders orange
  delay: number; // seconds after start before it starts flying home
};

const INK_RGB = "23,38,42";
const PERSIMMON_RGB = "232,90,30";
const SIZE_STEPS = 8;
const MIN_LUMINANCE = 0.13;
const SPRING = 0.075;
const DAMPING = 0.78;
const SWEEP_PERIOD = 5.5;

type Props = {
  alt: string;
  grid?: string;
  still?: string;
  stillWidth?: number;
  stillHeight?: number;
  /** Window event that starts the assembly. */
  startOn?: string;
  /** Start with every digit already in place (no fly-in). */
  assembled?: boolean;
  /** Seconds after start before the scan line begins sweeping. */
  sweepAfter?: number;
  /** Multiplier on per-row arrival delays. */
  pace?: number;
  /** Multiplier on the fly-in start radius. */
  spread?: number;
  /** Multiplier on the spring pull. */
  snap?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function BinaryPortrait({
  alt,
  grid = "/assets/binary-grid.json",
  still = "/assets/portrait-binary.webp",
  stillWidth = 900,
  stillHeight = 1110,
  startOn = "nk-hero-play",
  assembled = false,
  sweepAfter = 2.2,
  pace = 1,
  spread = 1,
  snap = 1,
  priority = false,
  sizes = "(max-width: 860px) 90vw, 45vw",
  className = "",
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let disposed = false;
    let visible = true;
    let started = false;
    let startTime = 0;
    let particles: Particle[] = [];
    let data: Grid | null = null;
    let cell = 0; // cell width in CSS px
    let rowH = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, on: false };
    // sprites[digit][hot ? 1 : 0][sizeStep]
    let sprites: HTMLCanvasElement[][][] = [];
    const font = jetbrainsMono.style.fontFamily;

    const buildSprites = () => {
      sprites = [0, 1].map((digit) =>
        [INK_RGB, PERSIMMON_RGB].map((rgb) =>
          Array.from({ length: SIZE_STEPS }, (_, step) => {
            const size = (0.45 + (step / (SIZE_STEPS - 1)) * 0.95) * cell * dpr;
            const sprite = document.createElement("canvas");
            sprite.width = Math.ceil(size * 0.8) + 2;
            sprite.height = Math.ceil(size * 1.1) + 2;
            const sctx = sprite.getContext("2d")!;
            sctx.font = `700 ${size}px ${font}, ui-monospace, monospace`;
            sctx.textAlign = "center";
            sctx.textBaseline = "middle";
            sctx.fillStyle = `rgb(${rgb})`;
            sctx.fillText(String(digit), sprite.width / 2, sprite.height / 2 + 1);
            return sprite;
          }),
        ),
      );
    };

    const layout = () => {
      const g = data;
      if (!g) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = wrap.clientWidth;
      cell = width / g.cols;
      rowH = cell * g.aspect;
      height = rowH * g.rows;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;

      const first = particles.length === 0;
      const next: Particle[] = [];
      let i = 0;
      g.data.forEach((row, r) => {
        for (let c = 0; c < row.length; c++) {
          const v = parseInt(row[c], 16) / 15;
          if (v < MIN_LUMINANCE) continue;
          const tx = (c + 0.5) * cell;
          const ty = (r + 0.5) * rowH;
          const prev = particles[i];
          const angle = Math.random() * Math.PI * 2;
          const radius = (0.6 + Math.random() * 0.9) * Math.max(width, height) * spread;
          next.push({
            tx,
            ty,
            x: assembled ? tx : first || !prev ? width / 2 + Math.cos(angle) * radius : prev.x,
            y: assembled ? ty : first || !prev ? height / 2 + Math.sin(angle) * radius : prev.y,
            vx: 0,
            vy: 0,
            v,
            ch: Math.random() < 0.5 ? 0 : 1,
            heat: 0,
            delay: ((r / g.rows) * 0.9 + Math.random() * 0.5) * pace,
          });
          i++;
        }
      });
      particles = next;
      buildSprites();
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible || !data) return;
      const t = started ? (now - startTime) / 1000 : -1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const sweep = t > sweepAfter ? ((t - sweepAfter) % SWEEP_PERIOD) / SWEEP_PERIOD : -1;
      const sweepX = sweep >= 0 ? -width * 0.08 + sweep * width * 1.16 : -9999;
      const repelRadius = Math.max(70, width * 0.16);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (t >= p.delay) {
          let ax = (p.tx - p.x) * SPRING * snap;
          let ay = (p.ty - p.y) * SPRING * snap;
          if (pointer.on) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < repelRadius * repelRadius) {
              const d = Math.sqrt(d2) || 1;
              const push = (1 - d / repelRadius) * 9;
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
        ctx.globalAlpha = Math.min(1, 0.32 + p.v * 0.8 + p.heat * 0.3);
        ctx.drawImage(
          sprite,
          p.x - sprite.width / dpr / 2,
          p.y - sprite.height / dpr / 2,
          sprite.width / dpr,
          sprite.height / dpr,
        );
      }

      ctx.globalAlpha = 1;
      if (sweepX > -width && sweepX < width * 1.1) {
        // Scan line with a small playhead triangle on top.
        ctx.fillStyle = `rgba(${PERSIMMON_RGB},0.85)`;
        ctx.fillRect(sweepX, 0, 1.5, height);
        ctx.beginPath();
        ctx.moveTo(sweepX - 6, 0);
        ctx.lineTo(sweepX + 7.5, 0);
        ctx.lineTo(sweepX + 0.75, 9);
        ctx.closePath();
        ctx.fill();
      }
    };

    const start = () => {
      if (started) return;
      started = true;
      startTime = performance.now();
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.on = true;
    };
    const onPointerLeave = () => {
      pointer.on = false;
    };
    const onResize = () => layout();
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "100px" },
    );

    observer.observe(wrap);
    // Wait for the mono face too, so the digit sprites are never drawn in a fallback font.
    Promise.all([
      fetch(grid).then((r) => r.json() as Promise<Grid>),
      document.fonts?.load(`700 16px ${font}`).catch(() => undefined),
    ])
      .then(([g]) => {
        if (disposed) return;
        data = g;
        layout();
        setLive(true);
        frame = requestAnimationFrame(draw);
        window.addEventListener(startOn, start);
        const introPlaying = document.documentElement.classList.contains("intro-play");
        // Fallback start in case the start event never fires.
        window.setTimeout(start, assembled ? 0 : introPlaying ? 2600 : 250);
      })
      .catch(() => {
        // Keep showing the still image.
      });
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      window.removeEventListener(startOn, start);
    };
  }, [grid, startOn, assembled, sweepAfter, pace, spread, snap]);

  return (
    <div ref={wrapRef} className={`binary${live ? " is-live" : ""} ${className}`}>
      <Image
        className="binary__still"
        src={still}
        alt={alt}
        width={stillWidth}
        height={stillHeight}
        sizes={sizes}
        priority={priority}
      />
      <canvas ref={canvasRef} className="binary__canvas" aria-hidden="true" />
    </div>
  );
}
