"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { introPlaying, onIntroDone, REDUCED_MOTION_QUERY } from "@/lib/intro";
import { jetbrainsMono } from "@/lib/fonts";
import { createDigits, SIZE_STEPS, STRIDE } from "./digits";

/** Luminance grid: one hex digit (0–f) per cell, `rows` strings of `cols` characters. */
type Grid = { cols: number; rows: number; aspect: number; data: string[] };

const MIN_LUMINANCE = 0.13;
const SPRING = 0.075;
const DAMPING = 0.78;
const SWEEP_AFTER = 2.2;
const SWEEP_PERIOD = 5.5;
/** The motion runs at 60 steps a second on every screen: no faster on a 144 Hz one, no slower on a busy one. */
const STEP_MS = 1000 / 60;
/** How often to check whether another sheet has slid over the portrait. */
const COVERED_MS = 400;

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
 * 0s and 1s on a WebGL canvas (digits.ts), cropped like the still (object-fit: cover). When the plate first comes into
 * view (and the loader has finished) the digits fly in and assemble; a persimmon scan line then sweeps
 * across every few seconds, flipping the digits it passes. The cursor pushes the digits aside and heats
 * them persimmon; they spring back home when it leaves. Reduced motion, or no WebGL, keeps the still
 * image. It stops working whenever it can't be seen: off screen, or under the next sheet.
 */
export function BinaryPortrait({ alt, src, width, height, grid, position = [0.5, 0.5], sizes = "50vw" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [px, py] = position;

  useEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const scan = scanRef.current;
    if (!wrap || !canvas || !scan) return;
    const digits = createDigits(canvas, () => setLive(false));
    if (!digits) return;

    const font = jetbrainsMono.style.fontFamily;
    const pointer = { x: -9999, y: -9999, on: false };
    const sheet = wrap.closest("[data-sheet]");
    let data: Grid | null = null;
    let cell = 0;
    let w = 0;
    let h = 0;
    let frame = 0;
    let disposed = false;
    let visible = false;
    let covered = false;
    let coveredAt = 0;
    let started = false;
    let startTime = 0;
    let last = 0;
    let owed = 0;

    // One entry per digit in each array: plain numbers side by side, which is far quicker to run through than objects.
    let n = 0;
    let home = new Float32Array(0); // x, y
    let pos = new Float32Array(0); // x, y
    let vel = new Float32Array(0); // x, y
    let heat = new Float32Array(0); // 0..1, above 0.35 draws persimmon
    let delay = new Float32Array(0); // seconds after the start before it flies home
    let tone = new Float32Array(0); // resting opacity
    let size = new Uint8Array(0); // size step
    let ch = new Uint8Array(0); // digit shown, 0 or 1
    let points = new Float32Array(0); // what the card draws

    // Lay the grid out with the same cover crop as the still, and (re)place every digit's home.
    const layout = () => {
      const g = data;
      if (!g) return;
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cell = Math.max(w / g.cols, h / (g.rows * g.aspect));
      const rowH = cell * g.aspect;
      const offX = (w - g.cols * cell) * px;
      const offY = (h - g.rows * rowH) * py;

      const found: number[] = []; // x, y, brightness, row
      g.data.forEach((row, r) => {
        const ty = offY + (r + 0.5) * rowH;
        if (ty < -rowH || ty > h + rowH) return;
        for (let c = 0; c < row.length; c++) {
          const v = parseInt(row[c], 16) / 15;
          const tx = offX + (c + 0.5) * cell;
          if (v >= MIN_LUMINANCE && tx >= -cell && tx <= w + cell) found.push(tx, ty, v, r);
        }
      });

      const before = pos;
      const had = n;
      n = found.length / 4;
      home = new Float32Array(n * 2);
      pos = new Float32Array(n * 2);
      vel = new Float32Array(n * 2);
      heat = new Float32Array(n);
      delay = new Float32Array(n);
      tone = new Float32Array(n);
      size = new Uint8Array(n);
      ch = new Uint8Array(n);
      points = new Float32Array(n * STRIDE);
      for (let i = 0; i < n; i++) {
        const v = found[i * 4 + 2];
        home[i * 2] = found[i * 4];
        home[i * 2 + 1] = found[i * 4 + 1];
        if (i < had) {
          pos[i * 2] = before[i * 2];
          pos[i * 2 + 1] = before[i * 2 + 1];
        } else {
          const angle = Math.random() * Math.PI * 2;
          const radius = (0.6 + Math.random() * 0.9) * Math.max(w, h);
          pos[i * 2] = w / 2 + Math.cos(angle) * radius;
          pos[i * 2 + 1] = h / 2 + Math.sin(angle) * radius;
        }
        delay[i] = (found[i * 4 + 3] / g.rows) * 0.9 + Math.random() * 0.5;
        tone[i] = 0.32 + v * 0.8;
        size[i] = Math.min(SIZE_STEPS - 1, Math.floor(v * SIZE_STEPS));
        ch[i] = Math.random() < 0.5 ? 0 : 1;
      }
      digits.resize(w, h, dpr, cell, font);
    };

    /** One 60th of a second. `t`: seconds since the start, -1 before it. */
    const advance = (t: number, sweepX: number) => {
      const repel = Math.max(70, w * 0.16);
      const near = cell * 1.6;
      for (let i = 0; i < n; i++) {
        const xi = i * 2;
        const yi = xi + 1;
        if (t >= delay[i]) {
          let ax = (home[xi] - pos[xi]) * SPRING;
          let ay = (home[yi] - pos[yi]) * SPRING;
          if (pointer.on) {
            const dx = pos[xi] - pointer.x;
            const dy = pos[yi] - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < repel * repel) {
              const d = Math.sqrt(d2) || 1;
              const push = (1 - d / repel) * 9;
              ax += (dx / d) * push;
              ay += (dy / d) * push;
              if (heat[i] < 0.7) heat[i] = 0.7;
            }
          }
          vel[xi] = (vel[xi] + ax) * DAMPING;
          vel[yi] = (vel[yi] + ay) * DAMPING;
          pos[xi] += vel[xi];
          pos[yi] += vel[yi];
        }
        if (Math.abs(pos[xi] - sweepX) < near) {
          heat[i] = 1;
          if (Math.random() < 0.5) ch[i] ^= 1;
        }
        heat[i] *= 0.955;
      }
      // A few digits flip at random all the time.
      for (let k = Math.round(n * 0.004); k > 0; k--) ch[(Math.random() * n) | 0] ^= 1;
    };

    /** True when another sheet has slid over the top of the portrait, the last part of it to be covered. */
    const isCovered = () => {
      const r = wrap.getBoundingClientRect();
      const under = document.elementsFromPoint(r.left + r.width / 2, Math.max(r.top, 0) + 4);
      const first = under.map((el) => el.closest("[data-sheet]")).find(Boolean);
      return Boolean(first) && first !== sheet;
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible || !n) return;
      if (now - coveredAt > COVERED_MS) {
        coveredAt = now;
        covered = isCovered();
      }
      owed += Math.min(now - last, STEP_MS * 3); // after a pause or a hiccup, carry on instead of catching up
      last = now;
      if (covered || owed < STEP_MS - 1) return;

      const t = started ? (now - startTime) / 1000 : -1;
      const sweep = t > SWEEP_AFTER ? ((t - SWEEP_AFTER) % SWEEP_PERIOD) / SWEEP_PERIOD : -1;
      const sweepX = sweep >= 0 ? -w * 0.08 + sweep * w * 1.16 : -9999;
      while (owed >= STEP_MS - 1) {
        advance(t, sweepX);
        owed = Math.max(0, owed - STEP_MS);
      }

      for (let i = 0; i < n; i++) {
        const o = i * STRIDE;
        points[o] = pos[i * 2];
        points[o + 1] = pos[i * 2 + 1];
        points[o + 2] = ch[i] * SIZE_STEPS + size[i];
        points[o + 3] = Math.min(1, tone[i] + heat[i] * 0.3) + (heat[i] > 0.35 ? 2 : 0);
      }
      digits.draw(points, n);
      scan.style.transform = `translate3d(${sweepX.toFixed(1)}px, 0, 0)`;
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
      digits.dispose();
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
      <div ref={scanRef} className="binary__scan" aria-hidden="true" />
    </div>
  );
}
