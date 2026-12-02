"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BinaryPortrait } from "@/components/binary/BinaryPortrait";
import { Footer } from "@/components/layout/Footer";
import { Masthead } from "@/components/layout/Masthead";
import { ArrowIcon, Cross, Roll } from "@/components/ui/primitives";
import { EMAIL, PORTRAITS, WORK_CATEGORIES, padIndex, type WorkCategory, type WorkItem } from "@/content/site";
import { consumeArrivedViaTransition } from "./transitionState";

const ALL = "all";
const workHref = (slug: string) => (slug === ALL ? "/work" : `/work/${slug}`);

/** Columns per row from the category's aspect ratio: tall → 4, wide → 2, otherwise 3. */
function columnsFor(ratio: string) {
  const [w, h] = ratio.split("/").map((n) => parseFloat(n));
  const r = w / h;
  return r < 0.7 ? 4 : r > 1.4 ? 2 : 3;
}

function PlayBadge() {
  return (
    <span className="gx-play" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
      </svg>
    </span>
  );
}

/** Dashed placeholder shown while a category has no pieces yet. */
function EmptyPlate({ cat, catIndex, k }: { cat: WorkCategory; catIndex: number; k: number }) {
  return (
    <div className="gx-plate gx-plate--empty" style={{ aspectRatio: cat.ratio }}>
      <Cross style={{ top: 10, left: 10 }} />
      <Cross style={{ bottom: 10, right: 10 }} />
      <span className="gx-plate__dots" aria-hidden="true" />
      {cat.kind === "video" ? <PlayBadge /> : null}
      <span className="gx-plate__tag">
        Plate {padIndex(catIndex)}.{k + 1}
      </span>
      <span className="gx-plate__soon">On the press</span>
    </div>
  );
}

const PLATE_SIZES = "(max-width: 520px) 100vw, (max-width: 860px) 50vw, 33vw";

function PlateMedia({ cat, item }: { cat: WorkCategory; item: WorkItem }) {
  if (cat.kind === "video") {
    return item.poster ? (
      <Image src={item.poster} alt="" fill sizes={PLATE_SIZES} />
    ) : (
      <video src={`${item.src}#t=0.1`} muted playsInline preload="metadata" />
    );
  }
  return <Image src={item.src} alt={item.title} fill sizes={PLATE_SIZES} />;
}

type Open = { ci: number; ii: number };

export function Gallery() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState<Open | null>(null);
  const [arrivedViaTransition] = useState(consumeArrivedViaTransition);

  const requested = pathname.startsWith("/work/") ? pathname.slice("/work/".length) : ALL;
  const active = WORK_CATEGORIES.some((c) => c.slug === requested) ? requested : ALL;

  const visible = useMemo(
    () =>
      WORK_CATEGORIES.map((c, ci) => ({ c, ci })).filter(({ c }) => active === ALL || c.slug === active),
    [active],
  );

  const step = useCallback(
    (delta: number) =>
      setOpen((cur) => {
        if (!cur) return cur;
        const n = WORK_CATEGORIES[cur.ci].items.length;
        return { ci: cur.ci, ii: (cur.ii + delta + n) % n };
      }),
    [],
  );

  // Lightbox keyboard controls + scroll lock.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("gx-locked");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("gx-locked");
    };
  }, [open, step]);

  // Entering the gallery starts at the top. Next.js can't do this for us: the pages under
  // /work render nothing (the gallery lives in the layout), so there is no segment to scroll to.
  // "instant" because the stylesheet sets `html { scroll-behavior: smooth }`, and a smooth scroll
  // gets cancelled while the transition overlay still has the page scroll-locked.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Picking a category from far down the page brings the run back into view.
  useEffect(() => {
    if (active === ALL) return;
    const run = document.querySelector(".gx-run");
    if (run && run.getBoundingClientRect().top < 0) run.scrollIntoView();
  }, [active]);

  const filter = (slug: string) => router.push(workHref(slug), { scroll: false });
  const current = open ? { cat: WORK_CATEGORIES[open.ci], item: WORK_CATEGORIES[open.ci].items[open.ii] } : null;

  return (
    <div className="site gx">
      <Masthead page="gallery" />
      <main id="top">
        <section className="gx-hero">
          <div className="sheet gx-hero__grid">
            <div className="gx-hero__text">
              <Link className="gx-back" href="/">
                <span aria-hidden="true">←</span> Back to the front sheet
              </Link>
              <h1 className="gx-hero__title">Work, sorted by the run it came from.</h1>
              <p className="gx-hero__lede">
                Print, screen and film from client and studio projects. Pick a category to see only that work, or
                scroll through all eleven.
              </p>
            </div>
            <figure className="gx-hero__portrait">
              <BinaryPortrait
                alt="Nitin Khatri wearing headphones, holding the N mark, drawn in binary code"
                grid={PORTRAITS.work.grid}
                still={PORTRAITS.work.still}
                stillWidth={900}
                stillHeight={1126}
                startOn="nk-gallery-play"
                assembled={arrivedViaTransition}
                sweepAfter={arrivedViaTransition ? 0.6 : 2.2}
                sizes="(max-width: 860px) 80vw, 460px"
                priority
              />
            </figure>
          </div>
        </section>

        <nav className="gx-filter" aria-label="Work categories">
          <div className="gx-filter__row">
            <button type="button" className="gx-chip" aria-pressed={active === ALL} onClick={() => filter(ALL)}>
              All work
            </button>
            {WORK_CATEGORIES.map((c) => (
              <button
                type="button"
                className="gx-chip"
                aria-pressed={active === c.slug}
                onClick={() => filter(c.slug)}
                key={c.slug}
              >
                {c.name}
              </button>
            ))}
          </div>
        </nav>

        <div className="gx-run">
          {visible.map(({ c, ci }) => {
            const empty = c.items.length === 0;
            const cols = columnsFor(c.ratio);
            return (
              // Keyed on the filter so categories replay their entrance when the filter changes.
              <section className="gx-cat" id={`cat-${c.slug}`} key={`${active}-${c.slug}`}>
                <div className="sheet gx-cat__grid">
                  <header className="gx-cat__head">
                    <span className="gx-cat__num">{padIndex(ci)}</span>
                    <h2 className="gx-cat__name">{c.name}</h2>
                    <p className="gx-cat__desc">{c.desc}</p>
                    <p className="gx-cat__meta">
                      {c.format}
                      <br />
                      {empty ? "Work being added" : `${c.items.length} piece${c.items.length > 1 ? "s" : ""}`}
                    </p>
                  </header>
                  <div className="gx-plates" data-cols={cols}>
                    {empty
                      ? Array.from({ length: cols }, (_, k) => <EmptyPlate cat={c} catIndex={ci} k={k} key={k} />)
                      : c.items.map((item, ii) => (
                          <button
                            type="button"
                            className="gx-plate"
                            style={{ aspectRatio: c.ratio }}
                            onClick={() => setOpen({ ci, ii })}
                            aria-label={`Open ${item.title}`}
                            key={item.src}
                          >
                            <PlateMedia cat={c} item={item} />
                            {c.kind === "video" ? <PlayBadge /> : null}
                            <span className="gx-plate__cap">
                              <b>{item.title}</b>
                              {[item.client, item.year].filter(Boolean).join(" · ")}
                            </span>
                          </button>
                        ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section className="gx-cta">
          <div className="sheet">
            <h2>Want the full reel or a specific piece?</h2>
            <p>
              Some client work can only be shared privately. Write and I’ll send the relevant files:{" "}
              <span className="gx-cta__mail">{EMAIL}</span>
            </p>
            <a className="seework" href={`mailto:${EMAIL}?subject=Portfolio%20request`}>
              <Roll>Request work samples</Roll> <ArrowIcon />
            </a>
          </div>
        </section>
      </main>
      <Footer />

      {current?.item ? (
        <div
          className="gx-box"
          role="dialog"
          aria-modal="true"
          aria-label={current.item.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(null);
          }}
        >
          <div className="gx-box__frame">
            {current.cat.kind === "video" ? (
              <video src={current.item.src} poster={current.item.poster} controls autoPlay playsInline />
            ) : (
              // Natural size and aspect are unknown per piece; the frame contains it with object-fit.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.item.src} alt={current.item.title} />
            )}
          </div>
          <div className="gx-box__bar">
            <span>
              <b>{current.item.title}</b> {current.cat.name}
              {current.item.client ? ` · ${current.item.client}` : ""}
            </span>
            <span className="gx-box__ctl">
              {current.cat.items.length > 1 ? (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Previous">
                    ←
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next">
                    →
                  </button>
                </>
              ) : null}
              <button type="button" onClick={() => setOpen(null)}>
                Close
              </button>
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
