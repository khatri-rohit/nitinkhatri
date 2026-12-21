"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function warmReel(src: string) {
    if (document.querySelector("link[data-reel-warm]")) return;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.type = "video/mp4";
    link.href = src;
    link.dataset.reelWarm = "";
    document.head.appendChild(link);
}

export type PageKey = "home" | "about" | "work" | "reel" | "cv" | "other";

/**
 * The site header. It inverts over whatever is underneath (mix-blend-mode: difference), so it reads on
 * the reel and on paper. It is not pinned to the screen: scrolling down sends it away, scrolling up (or
 * reaching the top) brings it back, and keyboard focus always brings it back.
 */
export function Header({ page, reelSrc }: { page: PageKey; reelSrc: string }) {
    const [away, setAway] = useState(false);

    useEffect(() => {
        let last = window.scrollY;
        let frame = 0;
        const update = () => {
            frame = 0;
            const y = window.scrollY;
            const delta = y - last;
            if (y < 80) {
                setAway(false);
                last = y;
                return;
            }
            if (Math.abs(delta) < 6) return; // ignore jitter and Lenis' tail
            setAway(delta > 0);
            last = y;
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <header
            className={away ? "hdr is-away" : "hdr"}
            onFocus={() => setAway(false)}
        >
            <Link className="wm" href="/" data-agent="home">
                Nitin Khatri
            </Link>
            <nav aria-label="Main">
                <Link
                    href="/work"
                    aria-current={page === "work" ? "page" : undefined}
                    data-agent="nav-work"
                >
                    Work
                </Link>
                <Link
                    href="/reel"
                    aria-current={page === "reel" ? "page" : undefined}
                    data-agent="nav-reel"
                    onPointerEnter={
                        page === "reel" ? undefined : () => warmReel(reelSrc)
                    }
                    onFocus={
                        page === "reel" ? undefined : () => warmReel(reelSrc)
                    }
                >
                    Showreel
                </Link>
                <Link
                    href="/about"
                    aria-current={page === "about" ? "page" : undefined}
                    data-agent="nav-about"
                >
                    About
                </Link>
                <Link
                    href="/cv"
                    aria-current={page === "cv" ? "page" : undefined}
                    data-agent="nav-cv"
                >
                    CV
                </Link>
                <a className="pill" href="#contact" data-agent="nav-email">
                    Email
                </a>
            </nav>
        </header>
    );
}
