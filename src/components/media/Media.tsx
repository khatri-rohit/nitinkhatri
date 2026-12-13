"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Piece } from "@/content/site";
import { useReducedMotion } from "@/lib/hooks";

/**
 * A film's three files, made together by scripts/compress-media.mjs: the full film, its silent preview
 * and its still. Set NEXT_PUBLIC_MEDIA_URL to serve the two videos from another host (e.g. Cloudflare R2).
 */
const filmFiles = (src: string) => {
  const name = src.replace(/\.mp4$/, "");
  const host = process.env.NEXT_PUBLIC_MEDIA_URL ?? "";
  return { full: `${host}${name}.mp4`, loop: `${host}${name}-loop.mp4`, still: `${name}.webp` };
};

/** Cover when the piece is near the tile's shape; otherwise show it whole on paper. */
export function fitFor(p: Pick<Piece, "w" | "h">, ratio?: string): "cover" | "contain" {
  if (!ratio) return "cover";
  const [w, h] = ratio.split("/").map(parseFloat);
  return Math.abs(p.w / p.h / (w / h) - 1) < 0.1 ? "cover" : "contain";
}

/**
 * One real piece, filling its positioned parent like the old placeholder plate (same `.art` box, so
 * the hover zooms still apply). Stills, a film's own still included, go through next/image. In grids a
 * film's short preview plays muted over its still on hover; in the viewer (`live`) the full film plays with
 * controls; with `auto` (the moving strips) the preview plays by itself whenever it is on screen.
 */
export function Media({
  p,
  sizes = "340px",
  ratio,
  live = false,
  auto = false,
}: {
  p: Pick<Piece, "src" | "w" | "h"> & { video?: boolean };
  sizes?: string;
  /** The tile's aspect ratio; decides cover or contain. */
  ratio?: string;
  live?: boolean;
  auto?: boolean;
}) {
  const fit = live ? "contain" : fitFor(p, ratio);
  const style = { "--bg": "var(--paper-2)" } as CSSProperties;
  return (
    <div className="art media" style={style} aria-hidden={live ? undefined : true}>
      {!(p.video && live) && (
        <Image src={p.video ? filmFiles(p.src).still : p.src} alt="" fill sizes={sizes} style={{ objectFit: fit }} />
      )}
      {p.video && (auto ? <Loop src={p.src} fit={fit} /> : <Clip src={p.src} fit={fit} live={live} />)}
    </div>
  );
}

/**
 * A clip that plays by itself, muted and looping. It loads once its sheet is near (not when the clip itself
 * shows, or it would slide in blank) and pauses off screen. Reduced motion: a still frame.
 */
function Loop({ src, fit }: { src: string; fit: "cover" | "contain" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const reduced = useReducedMotion();
  const { loop } = filmFiles(src);

  useEffect(() => {
    const el = ref.current;
    const sheet = el?.closest("[data-sheet]");
    if (near || !sheet) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    io.observe(sheet);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !near || reduced) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) void el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, [near, reduced]);

  return <video ref={ref} src={near && !reduced ? loop : undefined} style={{ objectFit: fit }} preload="metadata" muted loop playsInline />;
}

/** A film. In the viewer it plays in full; in grids hover loads the preview and plays it over the still. */
function Clip({ src, fit, live }: { src: string; fit: "cover" | "contain"; live: boolean }) {
  const { full, loop, still } = filmFiles(src);

  if (live) return <video src={full} poster={still} style={{ objectFit: fit }} controls autoPlay muted playsInline />;

  return (
    <video
      src={loop}
      style={{ objectFit: fit }}
      preload="none"
      muted
      loop
      playsInline
      onPointerEnter={(e) => void e.currentTarget.play().catch(() => {})}
      onPointerLeave={(e) => e.currentTarget.pause()}
    />
  );
}
