"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Media } from "@/components/media/Media";
import { Crosses } from "@/components/sheet/RunningHead";
import type { FlatPiece } from "./work";
import s from "./Viewer.module.css";

/**
 * The viewer: a native <dialog> (focus trap and Esc for free) on paper, the piece framed by
 * registration marks, a count "3 / 176", Close (Esc) and ← → pills. Steps through every piece in the
 * current view. `at` is the open piece, or null when closed.
 */
export function Viewer({
  items,
  at,
  onStep,
  onClose,
}: {
  items: FlatPiece[];
  at: number | null;
  onStep: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (dlg && at !== null && !dlg.open) dlg.showModal();
  }, [at]);

  // Close when the page goes away (or is hidden by a route change).
  useEffect(() => {
    const dlg = ref.current;
    return () => dlg?.close();
  }, []);

  const item = at !== null ? items[at] : undefined;
  const step = (d: number) => {
    if (at !== null) onStep((at + d + items.length) % items.length);
  };
  const [w, h] = item ? [item.p.w, item.p.h] : [1, 1];

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-label="Work viewer"
      data-lenis-prevent=""
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      onClick={(e) => {
        const t = e.target as HTMLElement;
        if (t === e.currentTarget || t.classList.contains(s.stage)) ref.current?.close();
      }}
    >
      {item && (
        <div className={s.lb}>
          <div className={s.top}>
            <span className="mono">
              {(at ?? 0) + 1} / {items.length}
            </span>
            <button type="button" className="mono" onClick={() => ref.current?.close()}>
              Close (Esc)
            </button>
          </div>
          <div className={s.stage}>
            <div className={s.media} style={{ "--r": w / h, "--ar": `${w} / ${h}` } as CSSProperties}>
              <Media key={item.p.src} p={item.p} live sizes="90vw" />
              <Crosses />
            </div>
          </div>
          <div className={s.bot}>
            <button type="button" aria-label="Previous piece" onClick={() => step(-1)}>
              ←
            </button>
            <div className={s.cap}>
              <b>
                {item.p.client} — {item.p.title}
              </b>
              <span className="mono">
                {item.k.n} {item.k.short} · {item.c.name}{item.p.year ? ` · ${item.p.year}` : ""}
              </span>
            </div>
            <button type="button" aria-label="Next piece" onClick={() => step(1)}>
              →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
