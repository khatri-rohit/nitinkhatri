"use client";

import { useEffect, useRef, useState } from "react";
import { Sheet } from "@/components/sheet/Sheet";
import { useReducedMotion } from "@/lib/hooks";
import s from "./Reel.module.css";

const VIDEO = "/work/hero-reel-368527.mp4"; // 1080p, no sound; the original is NK_Hero_Trailer_v01.mp4 in public/assets-src

const two = (n: number) => String(Math.floor(n)).padStart(2, "0");

/**
 * 1 · Reel. The showreel film, full bleed, muted and looping. Bottom right: timecode, a pause circle and
 * "Showreel 2026"; the orange progress bar runs along the bottom. Reduced motion holds the first frame
 * until the visitor presses play.
 */
export function Reel() {
  const reduce = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null); // the visitor's own play / pause, once made
  const playing = choice ?? !reduce;
  const videoRef = useRef<HTMLVideoElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !playing) return;
    video.muted = true; // browsers only autoplay silent video, and the server HTML can lack the attribute
    video.play().catch((e: DOMException) => {
      if (e.name === "NotAllowedError") setChoice(false); // e.g. low power mode: show the play button
    });
    let frame = 0;
    const tick = () => {
      const { currentTime: sec, duration } = video;
      if (tcRef.current) tcRef.current.textContent = `00:${two(sec)}:${two((sec % 1) * 25)}`;
      if (barRef.current && duration) barRef.current.style.transform = `scaleX(${sec / duration})`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      video.pause();
    };
  }, [playing]);

  return (
    <Sheet className={`s-reel ${s.reel}`} z={1} label="Showreel">
      <div className={s.frames}>
        <video ref={videoRef} src={VIDEO} preload="auto" muted loop playsInline aria-hidden="true" />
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
          <div className={s.ctrl}>
            <button
              type="button"
              aria-label={playing ? "Pause showreel" : "Play showreel"}
              onClick={() => setChoice(!playing)}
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
