"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Piece } from "@/content/site";

/** Raw file names carry spaces, "&" and brackets: encode each path segment. */
export const mediaUrl = (src: string) => src.split("/").map(encodeURIComponent).join("/");

/** Cover when the piece is near the tile's shape; otherwise show it whole on paper. */
export function fitFor(p: Pick<Piece, "w" | "h">, ratio?: string): "cover" | "contain" {
  if (!ratio) return "cover";
  const [w, h] = ratio.split("/").map(parseFloat);
  return Math.abs(p.w / p.h / (w / h) - 1) < 0.1 ? "cover" : "contain";
}

/**
 * One real piece, filling its positioned parent like the old placeholder plate (same `.art` box, so
 * the hover zooms still apply). Stills go through next/image. Motion shows a frame from the file and
 * only starts loading near the viewport; in grids it plays muted on hover, in the viewer (`live`) it
 * plays with controls.
 */
export function Media({
  p,
  sizes = "340px",
  ratio,
  live = false,
}: {
  p: Pick<Piece, "src" | "w" | "h"> & { video?: boolean };
  sizes?: string;
  /** The tile's aspect ratio; decides cover or contain. */
  ratio?: string;
  live?: boolean;
}) {
  const fit = live ? "contain" : fitFor(p, ratio);
  const style = { "--bg": "var(--paper-2)" } as CSSProperties;
  return (
    <div className="art media" style={style} aria-hidden={live ? undefined : true}>
      {p.video ? (
        <Clip src={mediaUrl(p.src)} fit={fit} live={live} />
      ) : (
        <Image src={mediaUrl(p.src)} alt="" fill sizes={sizes} style={{ objectFit: fit }} unoptimized={p.src.endsWith(".gif")} />
      )}
    </div>
  );
}

function Clip({ src, fit, live }: { src: string; fit: "cover" | "contain"; live: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(live);

  useEffect(() => {
    if (near) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  if (live) return <video ref={ref} src={src} style={{ objectFit: fit }} controls autoPlay muted playsInline />;

  return (
    <video
      ref={ref}
      src={near ? `${src}#t=1.5` : undefined}
      style={{ objectFit: fit }}
      preload="metadata"
      muted
      loop
      playsInline
      onPointerEnter={(e) => void e.currentTarget.play().catch(() => {})}
      onPointerLeave={(e) => e.currentTarget.pause()}
    />
  );
}
