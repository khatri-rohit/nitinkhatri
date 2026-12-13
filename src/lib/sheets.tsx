"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { REDUCED_MOTION_QUERY, introPlaying, onIntroDone } from "./intro";

gsap.registerPlugin(ScrollTrigger);

/**
 * How long a one-screen sheet stands still once it has landed, in screens of scroll, before the next one
 * starts to rise. Raise it for a longer pause, lower it for a shorter one; 0 turns it off.
 */
const HOLD = 0.25;

/**
 * The stacked-sheet slide and smooth scroll, ported from public/prototypes/v2/v2.js.
 *
 * - Lenis (lerp .11) runs on the GSAP ticker with lagSmoothing(0).
 * - Desktop (min-width 861px) only: every [data-sheet] but the last pins at "bottom bottom" for one
 *   screen of scroll (pinSpacing false) while the next slides over it. One timeline per sheet owns both
 *   the pin and the ease-back (scale .955, y -2vh, shade .22, scrub .6): separate triggers on a pinned
 *   element fire one pin-length late.
 * - The hold: a sheet that fits one screen would leave the moment it lands, so it first stands still for HOLD
 *   screens. The next sheet gets that distance as its top margin (--hold), the pin lasts that much longer, and
 *   the ease-back waits for it. A taller sheet counts its own scrolling towards the hold. Off on the Work page,
 *   whose long sheets hold by themselves.
 * - Reduced motion: no Lenis and no pins; the sheets simply stack. Phones: no pins.
 *
 * React note: GSAP wraps each pinned sheet in a .pin-spacer, so React must never insert or remove a
 * pinned <section> itself (its DOM parent is no longer the one React knows). Pages render a fixed set of
 * sheets and toggle `hidden` instead, then call rebuild(). Content inside a sheet can change freely.
 *
 * Every lookup is scoped to this page's root, never the whole document: with Cache Components, Next
 * keeps the previous route mounted but hidden, so ids such as #contact exist twice.
 */
export type SheetsApi = {
    /** Heights changed inside a sheet (filters, list/grid): re-measure the pins. */
    refresh(): void;
    /** Sheets were shown or hidden: unpin everything, pin again, re-measure. */
    rebuild(): void;
    /** Scroll to an element, measuring through pin-spacers. */
    scrollTo(el: HTMLElement, immediate?: boolean): void;
    /** Scroll back to the top of the page. */
    scrollTop(): void;
    /** Run once the pins are built (deep links). Returns a cancel function. */
    onReady(fn: () => void): () => void;
    /** The page root, for scoped queries. */
    root(): HTMLElement | null;
};

const SheetsContext = createContext<SheetsApi | null>(null);

export function useSheets(): SheetsApi {
    const api = use(SheetsContext);
    if (!api) throw new Error("useSheets must be used inside <SheetsProvider>");
    return api;
}

const reduced = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;

function createController(hold: boolean) {
    let el: HTMLDivElement | null = null;
    let lenis: Lenis | null = null;
    let mm: gsap.MatchMedia | null = null;
    let mounted = false;
    let ready = false;
    const queue = new Set<() => void>();
    const tick = (t: number) => lenis?.raf(t * 1000);
    const root = () => el;
    /** Callback ref for the page's wrapper element. */
    const attach = (node: HTMLDivElement | null) => {
        el = node;
    };

    /**
     * Where an element sits in the document. A pinned sheet is position:fixed, so its own box lies;
     * measure from its GSAP pin-spacer (which keeps its place in the flow) instead.
     */
    function docY(el: HTMLElement): number {
        let y = 0;
        let n: HTMLElement | null = el;
        while (n && !n.matches("[data-sheet]")) {
            y += n.offsetTop;
            n = n.offsetParent as HTMLElement | null;
        }
        if (!n || !n.parentElement)
            return el.getBoundingClientRect().top + window.scrollY - 72;
        const box = n.parentElement.classList.contains("pin-spacer")
            ? n.parentElement
            : n;
        return (
            box.getBoundingClientRect().top +
            window.scrollY +
            y -
            (el === n ? 0 : 72)
        );
    }

    /** Each sheet but the last pins at its bottom edge for one screen of scroll while the next slides over it. */
    function build() {
        const r = root();
        if (!r || reduced()) return;
        mm = gsap.matchMedia();
        mm.add("(min-width: 861px)", () => {
            // Tall sheets ease back around the screen you can see, not their far-off top: the origin sits at the last viewport.
            const origin = () =>
                r
                    .querySelectorAll<HTMLElement>(
                        "[data-sheet]:not([hidden]) [data-sheet-body]",
                    )
                    .forEach((b) => {
                        b.style.transformOrigin = `50% ${Math.max(0, b.offsetHeight - window.innerHeight)}px`;
                    });
            const sheets = Array.from(
                r.querySelectorAll<HTMLElement>("[data-sheet]"),
            ).filter((s) => !s.hidden);
            // Pixels each sheet holds. The gap sits above the next sheet, and the pinned one shows through it.
            const holds = sheets.map(() => 0);
            const measure = () => {
                origin();
                const vh = window.innerHeight;
                sheets.forEach((sheet, i) => {
                    const next = sheets[i + 1];
                    if (!next) return;
                    const extra =
                        (sheet.querySelector<HTMLElement>("[data-sheet-body]")
                            ?.offsetHeight ?? vh) - vh;
                    holds[i] = hold
                        ? Math.max(
                              0,
                              Math.round(HOLD * vh - Math.max(0, extra)),
                          )
                        : 0;
                    next.style.setProperty("--hold", `${holds[i]}px`);
                });
            };
            measure();
            ScrollTrigger.addEventListener("refreshInit", measure);
            sheets.forEach((sheet, i) => {
                if (i === sheets.length - 1) return;
                // Still for the hold, then even movement for the rest. Read live, so a resize keeps it right.
                const ease = (p: number) => {
                    const still = holds[i] / (holds[i] + window.innerHeight);
                    return Math.max(0, (p - still) / (1 - still));
                };
                // One trigger owns the pin and the ease-back. (Separate triggers on a pinned element get pushed
                // one pin-length later by ScrollTrigger, so the slide-back would happen after the sheet had gone.)
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: sheet,
                        start: "bottom bottom",
                        end: () => `+=${holds[i] + window.innerHeight}`,
                        pin: true,
                        pinSpacing: false,
                        scrub: 0.6,
                        invalidateOnRefresh: true,
                    },
                });
                const body = sheet.querySelector("[data-sheet-body]");
                if (body)
                    tl.to(
                        body,
                        {
                            scale: 0.955,
                            y: () => -0.02 * window.innerHeight,
                            ease,
                        },
                        0,
                    );
                const shade = sheet.querySelector(".sheet-shade");
                if (shade) tl.to(shade, { opacity: 0.22, ease }, 0);
            });
            return () => {
                ScrollTrigger.removeEventListener("refreshInit", measure);
                sheets.forEach((sheet) => sheet.style.removeProperty("--hold"));
            };
        });
    }

    const refresh = () => {
        if (mounted) ScrollTrigger.refresh();
    };

    function find(hash: string): HTMLElement | null {
        const r = root();
        if (!r || hash.length < 2) return null;
        try {
            return r.querySelector<HTMLElement>(
                `#${CSS.escape(decodeURIComponent(hash.slice(1)))}`,
            );
        } catch {
            return null;
        }
    }

    // In-page anchors glide through the pins (and resolve inside this page only).
    function onClick(e: MouseEvent) {
        if (
            e.defaultPrevented ||
            e.button !== 0 ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey
        )
            return;
        const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>(
            'a[href^="#"]',
        );
        if (!a) return;
        const el = find(a.getAttribute("href") ?? "");
        if (!el) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(docY(el), { duration: 1.4 });
        else el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
        if (a.classList.contains("skip")) el.focus({ preventScroll: true });
    }

    const api: SheetsApi = {
        refresh,
        rebuild() {
            if (!mounted) return;
            mm?.revert();
            mm = null;
            build();
            ScrollTrigger.refresh();
        },
        scrollTo(el, immediate = false) {
            if (!lenis) {
                el.scrollIntoView({
                    behavior: immediate || reduced() ? "auto" : "smooth",
                });
                return;
            }
            lenis.resize();
            lenis.scrollTo(
                docY(el),
                immediate
                    ? { immediate: true, force: true }
                    : { duration: 1.2 },
            );
        },
        scrollTop() {
            if (!lenis) {
                window.scrollTo({
                    top: 0,
                    behavior: reduced() ? "auto" : "smooth",
                });
                return;
            }
            lenis.resize();
            lenis.scrollTo(0, { duration: 1.2 });
        },
        onReady(fn) {
            if (ready) {
                const id = requestAnimationFrame(fn);
                return () => cancelAnimationFrame(id);
            }
            queue.add(fn);
            return () => {
                queue.delete(fn);
            };
        },
        root,
    };

    function mount() {
        mounted = true;
        if (!reduced()) {
            lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
            lenis.on("scroll", ScrollTrigger.update);
            gsap.ticker.add(tick);
            gsap.ticker.lagSmoothing(0);
            if (introPlaying()) lenis.stop();
        }
        document.addEventListener("click", onClick);
        build();

        // The loader hides the scrollbar while it plays; re-measure once the page is free to scroll.
        const offIntro = onIntroDone(() => {
            lenis?.start();
            refresh();
        });
        // Images and fonts change sheet heights.
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(refresh);

        ready = true;
        const raf = requestAnimationFrame(() => {
            queue.forEach((fn) => fn());
            queue.clear();
        });

        return () => {
            mounted = false;
            ready = false;
            cancelAnimationFrame(raf);
            queue.clear();
            offIntro();
            window.removeEventListener("load", refresh);
            document.removeEventListener("click", onClick);
            mm?.revert();
            mm = null;
            if (lenis) {
                gsap.ticker.remove(tick);
                lenis.destroy();
                lenis = null;
            }
        };
    }

    return { api, mount, attach };
}

/** Wraps one page: owns its Lenis instance and its pins for as long as the page is visible. `hold`: see HOLD. */
export function SheetsProvider({
    hold = true,
    children,
}: {
    hold?: boolean;
    children: ReactNode;
}) {
    const [{ api, mount, attach }] = useState(() => createController(hold));
    useEffect(mount, [mount]);
    return (
        <SheetsContext value={api}>
            <div ref={attach}>{children}</div>
        </SheetsContext>
    );
}
