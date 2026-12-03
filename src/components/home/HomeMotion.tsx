"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { markIntroSeen, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HEADER_OFFSET = 64;

/**
 * Finishing the intro on unmount is deferred one tick: React Strict Mode (dev) unmounts and
 * remounts immediately, and the remount must still see `intro-play` to replay the intro.
 * A real unmount (navigating away mid-intro) lets the timeout run.
 */
let introTeardown: number | undefined;
/** Set when the intro was hidden by the CSS failsafe before scripts ran; it then stays unseen. */
let introSkipped = false;

/**
 * Every animation on the home page: smooth scroll, intro, hero reveal, scroll reveals,
 * stacked-sheet pinning and the magnetic email link. Renders nothing; it targets the
 * server-rendered markup by class name, exactly as the original artifact did.
 */
export function HomeMotion() {
  useGSAP(() => {
    const root = document.documentElement;
    window.clearTimeout(introTeardown);

    if (prefersReducedMotion()) {
      root.classList.remove("motion-ready", "intro-play");
      return;
    }

    const cleanups: Array<() => void> = [];
    let disposed = false;

    ScrollTrigger.config({ ignoreMobileResize: true });

    // Smooth scroll, driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
    const lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    });

    // In-page anchors glide instead of jumping.
    const onAnchorClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const target = href === "#top" ? document.body : document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: href === "#top" ? 0 : -HEADER_OFFSET, duration: 1.4 });
    };
    document.addEventListener("click", onAnchorClick);
    cleanups.push(() => document.removeEventListener("click", onAnchorClick));

    // --- Hero reveal -------------------------------------------------------------------------
    const lines = gsap.utils.toArray<HTMLElement>(".line > span");
    const heroRest = gsap.utils.toArray<HTMLElement>("[data-hero-rest]");
    root.classList.remove("motion-ready");
    gsap.set(lines, { y: 0, yPercent: 108 });

    const playHero = () => {
      window.dispatchEvent(new Event("nk-hero-play"));
      gsap.to(lines, { y: 0, yPercent: 0, duration: 1.15, ease: "power4.out", stagger: 0.1 });
      gsap.fromTo(heroRest, { y: 26 }, { y: 0, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.3 });
    };

    // --- Intro (first visit per session) ----------------------------------------------------
    // The CSS failsafe hides the overlay 4.5s after first paint. If scripts arrived later than
    // that (slow network, dev compile), the visitor never saw the intro: skip it without
    // marking it seen, so the next load plays it. Otherwise the timeline owns the overlay
    // from here, so the failsafe must not cut its slide-out short.
    const introEl = document.querySelector<HTMLElement>(".intro");
    const introMissed =
      !!introEl && root.classList.contains("intro-play") && getComputedStyle(introEl).visibility === "hidden";
    if (introMissed) introSkipped = true;
    const intro = introMissed ? null : introEl;
    if (intro && root.classList.contains("intro-play")) {
      intro.style.animation = "none";
      lenis.stop();
      const counter = intro.querySelector<HTMLElement>("[data-count]");
      const count = { v: 0 };
      const finish = () => {
        root.classList.remove("intro-play");
        lenis.start();
        markIntroSeen();
      };
      const tl = gsap.timeline({ onComplete: finish });
      tl.fromTo(".intro__ink", { x: 26, y: -16 }, { x: 0, y: 0, duration: 1, ease: "expo.out" }, 0.15)
        .to(
          count,
          {
            v: 13,
            duration: 1,
            ease: "power1.inOut",
            onUpdate: () => {
              if (counter) counter.textContent = String(Math.round(count.v)).padStart(2, "0");
            },
          },
          0.1,
        )
        .fromTo(
          ".intro__portrait img",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "power4.inOut" },
          0.2,
        )
        .to(intro, { yPercent: -100, duration: 0.9, ease: "power3.inOut" }, 1.5)
        .add(playHero, 1.7);

      const skip = intro.querySelector(".intro__skip");
      const onSkip = () => tl.progress(1);
      skip?.addEventListener("click", onSkip);
      cleanups.push(() => skip?.removeEventListener("click", onSkip));
    } else {
      root.classList.remove("intro-play");
      playHero();
    }

    // --- Scroll reveals (created top to bottom, as ScrollTrigger expects) --------------------
    gsap.from(".brandwall__item", {
      y: 34,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.04,
      scrollTrigger: { trigger: ".brandwall", start: "top 84%" },
    });
    gsap.from(".index__row", {
      y: 30,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.05,
      scrollTrigger: { trigger: ".index", start: "top 82%" },
    });
    gsap.fromTo(
      ".dossier__stamp span",
      { scale: 1.5, rotate: -15 },
      {
        scale: 1,
        rotate: -4,
        duration: 0.7,
        ease: "back.out(2.4)",
        scrollTrigger: { trigger: ".dossier", start: "top 72%" },
      },
    );
    gsap.from(".role", {
      x: 28,
      duration: 0.85,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: ".roles", start: "top 80%" },
    });
    gsap.from(".tool", {
      y: 18,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.03,
      scrollTrigger: { trigger: ".ledger", start: "top 82%" },
    });
    gsap.from(".contact [data-reveal]", {
      y: 34,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: ".contact", start: "top 70%" },
    });
    gsap.fromTo(
      ".contact__plate img",
      { yPercent: -10, scale: 1.14 },
      {
        yPercent: 6,
        scale: 1.14,
        ease: "none",
        scrollTrigger: { trigger: ".contact__plate", start: "top bottom", end: "bottom top", scrub: true },
      },
    );

    // --- Desktop only: ink line + stacked sheets ---------------------------------------------
    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      gsap.fromTo(
        ".inkline",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "#work", start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-sheet]").forEach((sheet) => {
        // Only sheets taller than the viewport hold while the next one slides over.
        if (sheet.offsetHeight < window.innerHeight * 0.98) return;
        const range = {
          trigger: sheet,
          start: "bottom bottom",
          end: () => `+=${window.innerHeight}`,
        };
        ScrollTrigger.create({ ...range, pin: true, pinSpacing: false });
        const body = sheet.querySelector("[data-sheet-body]");
        const shade = sheet.querySelector(".sheet-shade");
        if (body) gsap.to(body, { scale: 0.955, yPercent: -2, ease: "none", scrollTrigger: { ...range, scrub: true } });
        if (shade) gsap.to(shade, { opacity: 0.22, ease: "none", scrollTrigger: { ...range, scrub: true } });
      });
    });
    cleanups.push(() => mm.revert());

    // --- Magnetic email link (fine pointers only) ---------------------------------------------
    const mail = document.querySelector<HTMLElement>(".mail");
    if (mail && window.matchMedia("(pointer: fine)").matches) {
      const toX = gsap.quickTo(mail, "x", { duration: 0.55, ease: "power3" });
      const toY = gsap.quickTo(mail, "y", { duration: 0.55, ease: "power3" });
      const onMove = (e: MouseEvent) => {
        const r = mail.getBoundingClientRect();
        toX((e.clientX - (r.left + r.width / 2)) * 0.16);
        toY((e.clientY - (r.top + r.height / 2)) * 0.32);
      };
      const onLeave = () => {
        toX(0);
        toY(0);
      };
      mail.addEventListener("mousemove", onMove);
      mail.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        mail.removeEventListener("mousemove", onMove);
        mail.removeEventListener("mouseleave", onLeave);
      });
    }

    // --- Arriving with a section hash: jump there once pins have measured -------------------
    const jumpToHash = () => {
      const id = window.location.hash.slice(1);
      const target = id && id !== "top" ? document.getElementById(id) : null;
      if (!target) return;
      ScrollTrigger.refresh();
      const y = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      lenis.scrollTo(y, { immediate: true, force: true });
    };
    const hashTimers = [window.setTimeout(jumpToHash, 120), window.setTimeout(jumpToHash, 700)];
    cleanups.push(() => hashTimers.forEach((t) => window.clearTimeout(t)));

    // Late fonts and images shift layout; re-measure triggers.
    const refresh = () => {
      if (!disposed) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    cleanups.push(() => window.removeEventListener("load", refresh));

    return () => {
      disposed = true;
      cleanups.reverse().forEach((fn) => fn());
      introTeardown = window.setTimeout(() => {
        root.classList.remove("intro-play");
        if (!introSkipped) markIntroSeen();
      }, 0);
    };
  }, []);

  // Reduced motion has no Lenis, so honour a section hash with a plain jump.
  useEffect(() => {
    if (!prefersReducedMotion()) return;
    const id = window.location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const target = id && id !== "top" ? document.getElementById(id) : null;
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    }, 30);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
