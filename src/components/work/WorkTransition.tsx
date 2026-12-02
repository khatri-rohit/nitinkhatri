"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { BinaryPortrait } from "@/components/binary/BinaryPortrait";
import { Cross } from "@/components/ui/primitives";
import { PORTRAITS, WORK_CATEGORIES } from "@/content/site";
import { markArrivingViaTransition } from "./transitionState";

/** When the overlay starts lifting and the gallery is navigated to. */
const ARRIVE_MS = 2750;
/** When the overlay has fully lifted (wt-out is 0.9s) and can unmount. */
const DONE_MS = 3700;

type Props = { onArrive: () => void; onDone: () => void };

/** Full-screen "Selected work." overlay played when leaving the home page for the gallery. */
export function WorkTransition({ onArrive, onDone }: Props) {
  const [phase, setPhase] = useState<"in" | "out">("in");
  const [count, setCount] = useState(0);
  const leaving = useRef(false);
  const timers = useRef<number[]>([]);

  const leave = () => {
    if (leaving.current) return;
    leaving.current = true;
    timers.current.forEach((t) => window.clearTimeout(t));
    markArrivingViaTransition();
    onArrive();
    setPhase("out");
    timers.current = [window.setTimeout(onDone, DONE_MS - ARRIVE_MS)];
  };
  const leaveFromEffect = useEffectEvent(leave);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("gx-locked");
    const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

    later(260, () => window.dispatchEvent(new Event("nk-work-play")));
    WORK_CATEGORIES.forEach((_, i) => later(520 + i * 140, () => setCount(i + 1)));
    later(ARRIVE_MS, () => leaveFromEffect());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") leaveFromEffect();
    };
    window.addEventListener("keydown", onKey);
    const pending = timers.current;
    return () => {
      root.classList.remove("gx-locked");
      window.removeEventListener("keydown", onKey);
      pending.forEach((t) => window.clearTimeout(t));
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const total = WORK_CATEGORIES.length;
  const ticker = count > 0 && count <= total ? WORK_CATEGORIES[count - 1].name : "Pulling the run";

  return (
    <div className={`wt wt--${phase}`} role="status" aria-live="polite" aria-label="Opening the work gallery">
      <Cross style={{ top: 22, left: 22 }} />
      <Cross style={{ top: 22, right: 22 }} />
      <Cross style={{ bottom: 22, left: 22 }} />
      <Cross style={{ bottom: 22, right: 22 }} />
      <button type="button" className="wt__skip" onClick={leave}>
        Skip
      </button>
      <div className="wt__body">
        <div className="wt__words" aria-hidden="true">
          <span className="wt__line">
            <span>Selected</span>
          </span>
          <span className="wt__line">
            <span>
              work<em>.</em>
            </span>
          </span>
        </div>
        <div className="wt__portrait">
          <BinaryPortrait
            alt="Nitin Khatri wearing headphones, holding the N mark, drawn in binary code"
            grid={PORTRAITS.work.grid}
            still={PORTRAITS.work.still}
            stillWidth={900}
            stillHeight={1126}
            startOn="nk-work-play"
            sweepAfter={1.25}
            pace={0.5}
            spread={0.55}
            snap={1.5}
            sizes="(max-width: 860px) 78vw, 40vw"
          />
        </div>
      </div>
      <div className="wt__foot" aria-hidden="true">
        {/* Keyed so each new name replays the wt-tick animation. */}
        <span className="wt__ticker" key={ticker}>
          {ticker}
        </span>
        <span>
          <b>{String(Math.min(count, total)).padStart(2, "0")}</b> / {total}
        </span>
      </div>
      <span className="wt__edge" aria-hidden="true" />
    </div>
  );
}
