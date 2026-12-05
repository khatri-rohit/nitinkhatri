"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Crosses } from "@/components/sheet/RunningHead";
import { CATS } from "@/content/site";
import { finishIntro, introPlaying } from "@/lib/intro";

/**
 * Strict Mode (dev) unmounts and remounts at once; finishing on unmount is deferred one tick so the
 * remount can still play the run. A real unmount lets the timeout fire.
 */
let teardown: number | undefined;

/**
 * The loader, adapted from the "Nitin Khatri Portfolio" artifact to the v2 type and rules: the name
 * prints in poster caps, the persimmon plate slides into register over the ink, the binary portrait
 * plate (with its registration marks) is pulled from the bottom while the format counter runs to 13,
 * then the sheet lifts away. Plays on every full page load, never on client-side navigation; the
 * visitor can skip it. Lives in the root layout so it survives route changes.
 */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    window.clearTimeout(teardown);
    const el = ref.current;
    if (!el || !introPlaying()) return;
    // Scripts arrived after the CSS failsafe had already hidden the sheet: the visitor never saw it.
    if (getComputedStyle(el).visibility === "hidden") {
      finishIntro();
      return;
    }
    // From here the timeline owns the sheet, so the failsafes must not cut it short.
    el.style.animation = "none";
    document.body.style.animation = "none";

    const q = gsap.utils.selector(el);
    const counter = el.querySelector<HTMLElement>("[data-count]");
    const count = { v: 0 };
    const tl = gsap.timeline({ onComplete: finishIntro });
    tl.fromTo(q(".intro__ink"), { x: 26, y: -16 }, { x: 0, y: 0, duration: 1, ease: "expo.out" }, 0.15)
      .to(
        count,
        {
          v: CATS.length,
          duration: 1,
          ease: "power1.inOut",
          onUpdate: () => {
            if (counter) counter.textContent = String(Math.round(count.v));
          },
        },
        0.1,
      )
      .fromTo(
        q(".intro__plate img"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "power4.inOut" },
        0.2,
      )
      .fromTo(q(".intro__plate .crosses"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.9)
      .to(el, { yPercent: -100, duration: 0.9, ease: "power3.inOut" }, 1.5);
    tlRef.current = tl;

    return () => {
      tl.kill();
      tlRef.current = null;
      gsap.set(el, { clearProps: "transform" });
      teardown = window.setTimeout(finishIntro, 0);
    };
  }, []);

  return (
    <div ref={ref} className="intro">
      <button type="button" className="pill mono intro__skip" onClick={() => tlRef.current?.progress(1)}>
        Skip intro
      </button>
      <div className="intro__mark" aria-hidden="true">
        <span className="intro__base">
          Nitin
          <br />
          Khatri
        </span>
        <span className="intro__ink">
          Nitin
          <br />
          Khatri
        </span>
      </div>
      <div className="intro__plate" aria-hidden="true">
        <Image src="/assets/portrait-binary.webp" alt="" width={900} height={1110} preload sizes="(max-width: 860px) 40vw, 26vw" />
        <Crosses />
      </div>
      <div className="intro__foot eyebrow" aria-hidden="true">
        <span className="mono">Pulling the run</span>
        <span className="mono soft">
          <b data-count="">0</b> / {CATS.length} formats
        </span>
      </div>
    </div>
  );
}
