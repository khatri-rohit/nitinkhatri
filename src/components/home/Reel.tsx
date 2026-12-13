"use client";

import { useEffect, useRef, useState } from "react";
import { Plate } from "@/components/plate/Plate";
import { Sheet } from "@/components/sheet/Sheet";
import { SHOWREEL as PROJECTS } from "@/content/site";
import { useReducedMotion } from "@/lib/hooks";
import s from "./Reel.module.css";

const SHOT = 3200; // ms per project

/**
 * 1 · Reel. A full-bleed showreel stand-in: one plate per selected project, crossfading with a slow
 * push-in. Bottom right: timecode, the now-playing title and client, a pause circle and "Showreel
 * 2026"; the orange progress bar runs along the bottom. Reduced motion holds the first frame.
 */
export function Reel() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [shot, setShot] = useState(0);
  const [reach, setReach] = useState(1); // frames up to here exist: each is added one shot early, so its pictures don't slow the first load
  const playing = !paused && !reduce;
  const playingRef = useRef(playing);
  const tcRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    let elapsed = 0;
    let last = performance.now();
    let current = 0;
    let frame = 0;
    const total = SHOT * PROJECTS.length;
    const tick = (now: number) => {
      if (playingRef.current) {
        elapsed += Math.max(0, now - last);
        const n = Math.floor(elapsed / SHOT) % PROJECTS.length;
        if (n !== current) {
          current = n;
          setShot(n);
          setReach((r) => Math.max(r, n + 1));
        }
        const sec = (elapsed % total) / 1000;
        if (tcRef.current)
          tcRef.current.textContent = `00:${String(Math.floor(sec)).padStart(2, "0")}:${String(Math.floor((sec % 1) * 25)).padStart(2, "0")}`;
        if (barRef.current) barRef.current.style.transform = `scaleX(${(elapsed % total) / total})`;
      }
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const now = PROJECTS[shot];

  return (
    <Sheet className={`s-reel ${s.reel}`} z={1} label="Showreel">
      <div className={s.frames}>
        {PROJECTS.map((p, i) => (
          <div key={p.slug} className={i === shot ? s.on : undefined}>
            {i <= reach && <Plate art={p.art} c={p.c} sizes="100vw" />}
          </div>
        ))}
      </div>
      <div className={s.title}>
        <div>
          <h1>
            Nitin
            <br />
            Khatri
          </h1>
          <p className={s.lede}>Graphic &amp; motion designer. Brand, campaign, motion and 3D for fintech, sport and travel.</p>
        </div>
        <div className={s.now}>
          <span className="mono" ref={tcRef}>
            00:00:00
          </span>
          <div>
            <b>{now.title}</b>
            <span className={`mono ${s.dim}`}>{now.client}</span>
          </div>
          <div className={s.ctrl}>
            <button
              type="button"
              aria-label={playing ? "Pause showreel" : "Play showreel"}
              onClick={() => setPaused(playing)}
            >
              {playing ? "❚❚" : "▶"}
            </button>
            <span className="mono">Showreel 2026</span>
          </div>
        </div>
      </div>
      <div className={s.bar} ref={barRef} />
    </Sheet>
  );
}
