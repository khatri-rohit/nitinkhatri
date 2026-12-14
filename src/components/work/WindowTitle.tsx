"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { REDUCED_MOTION_QUERY } from "@/lib/intro";
import { SHOWREEL_VIDEO } from "@/content/site";
import s from "./WindowTitle.module.css";

/**
 * The Work cover's title as a window: "ALL WORK" in poster caps, set on one line as large as the
 * space allows, its letters cut out of the paper so the hero showreel plays behind them, muted and
 * looping. Outside the letters the page stays clean paper. Reduced motion holds the first frame.
 *
 * How the cut works: the heading is black type on white with `lighten`, so the work shows only where
 * the type is; a paper layer on top with `multiply` turns the white back into paper and gives the work
 * a faint printed warmth. The heading stays real text for readers and search.
 */
export function WindowTitle({ id, children }: { id: string; children: string }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // The hook still reads false on its first run, so ask the browser directly before any play().
    if (reduce || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      v.pause();
      v.currentTime = 0; // hold the first frame
      return;
    }
    v.muted = true; // browsers only autoplay silent video
    // When the browser blocks autoplay, the first frame stays on show, as it does for reduced motion.
    void v.play().catch(() => undefined);
  }, [reduce]);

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
        <video ref={video} className={s.film} src={SHOWREEL_VIDEO} muted loop playsInline preload="auto" aria-hidden="true" />
        <h1 ref={h1} id={id} className={s.type}>
          {children.split(" ").map((w, i) => (
            <span key={i}>{(i ? " " : "") + w}</span>
          ))}
        </h1>
      </div>
    </div>
  );
}
