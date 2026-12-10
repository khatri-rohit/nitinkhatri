"use client";

import { useLayoutEffect, useRef } from "react";
import { Media } from "@/components/media/Media";
import { STILL_RUN, type Format, type Piece } from "@/content/site";
import s from "./WindowTitle.module.css";

const TOP = STILL_RUN.filter((_, i) => i % 2 === 0).slice(0, 16);
const BOTTOM = STILL_RUN.filter((_, i) => i % 2 === 1).slice(0, 16);

/** One row of pieces, held twice so the -50% loop is seamless. */
function Row({ items, rev }: { items: { p: Piece; c: Format }[]; rev?: boolean }) {
  const all = [...items, ...items];
  return (
    <div className={rev ? `${s.row} ${s.rev}` : s.row}>
      {all.map(({ p, c }, i) => (
        <span key={i} style={{ aspectRatio: c.ratio }}>
          <Media p={p} ratio={c.ratio} sizes="320px" />
        </span>
      ))}
    </div>
  );
}

/**
 * The Work cover's title as a window: "ALL WORK" in poster caps, set on one line as large as the
 * space allows, its letters cut out of the paper so two rows of real pieces drift past behind them
 * (opposite directions, never stopping). Outside the letters the page stays clean paper.
 *
 * How the cut works: the heading is black type on white with `lighten`, so the work shows only where
 * the type is; a paper layer on top with `multiply` turns the white back into paper and gives the work
 * a faint printed warmth. The heading stays real text for readers and search.
 */
export function WindowTitle({ id, children }: { id: string; children: string }) {
  const box = useRef<HTMLDivElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);

  // Fit to the width, capped by the height left on the sheet: one line, or a word per line when the
  // sheet is tall enough for that to set bigger.
  useLayoutEffect(() => {
    const b = box.current;
    const h = h1.current;
    if (!b || !h) return;
    const fit = () => {
      h.style.fontSize = "100px";
      h.classList.remove(s.stack);
      const one = h.getBoundingClientRect().width;
      const word = Math.max(...Array.from(h.children, (c) => c.getBoundingClientRect().width));
      const lines = h.children.length;
      const a = Math.min((100 * b.clientWidth) / one, b.clientHeight / 0.82);
      const z = Math.min((100 * b.clientWidth) / word, b.clientHeight / (0.82 * lines));
      if (z > a) h.classList.add(s.stack);
      h.style.fontSize = `${Math.max(48, Math.floor(Math.max(a, z)))}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className={s.box}>
      <div className={s.window}>
        <div className={s.reel} aria-hidden="true">
          <Row items={TOP} />
          <Row items={BOTTOM} rev />
        </div>
        <h1 ref={h1} id={id} className={s.type}>
          {children.split(" ").map((w, i) => (
            <span key={i}>{(i ? " " : "") + w}</span>
          ))}
        </h1>
      </div>
    </div>
  );
}
