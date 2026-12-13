import type { CSSProperties } from "react";
import { Media } from "@/components/media/Media";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { DISC, pieces } from "@/content/site";
import { Play } from "./Play";
import { cols, count, kindOf, pad, type DiscView } from "./work";
import s from "./DisciplineSheet.module.css";

/**
 * One discipline: running head "Discipline 01 / 07 ——— Contents ↑", the orange poster numeral, H2,
 * lede and meta (Formats · Pieces · Kind), one run per format (name, count, Still/Motion · ratio, a
 * grid of pieces), then the link to the next discipline. Hidden (not removed) when the current
 * All / Stills / Motion view has nothing in it, so the pins never lose a node (lib/sheets.tsx).
 */
export function DisciplineSheet({
  d,
  z,
  next,
  firstIndex,
  onOpen,
}: {
  d: DiscView;
  z: number;
  /** The next discipline shown in this view, if any. */
  next?: DiscView;
  /** Index of this sheet's first piece in the viewer's flat list. */
  firstIndex: number;
  onOpen: (i: number) => void;
}) {
  const { k, cats } = d;
  // Where each run's pieces start in the viewer's flat list.
  const starts = cats.map((_, ci) => firstIndex + count(cats.slice(0, ci)));

  return (
    <Sheet id={`d-${k.n}`} className="s-disc" z={z} labelledBy={`h-${k.n}`} hidden={!cats.length}>
      <RunningHead
        name={`Discipline ${k.n} / ${pad(DISC.length)}`}
        fact={
          <a className="mono soft" href="#w-h">
            Contents ↑
          </a>
        }
      />
      <header className={s.head}>
        <span className={s.n} aria-hidden="true">
          {k.n}
        </span>
        <div className={s.title}>
          <h2 id={`h-${k.n}`}>{k.name}</h2>
          <p>{k.desc}</p>
        </div>
        <dl className={`${s.meta} mono`}>
          <div>
            <dt>Formats</dt>
            <dd>{cats.length}</dd>
          </div>
          <div>
            <dt>Pieces</dt>
            <dd>{count(cats)}</dd>
          </div>
          <div>
            <dt>Kind</dt>
            <dd>{cats.length ? kindOf(cats) : "None"}</dd>
          </div>
        </dl>
      </header>
      {cats.map((c, ci) => (
        <section key={c.slug} className={s.run} id={c.slug} aria-labelledby={`h-${c.slug}`}>
          <div className={s.run__side}>
            <h3 id={`h-${c.slug}`}>{c.name}</h3>
            <div className={`${s.run__meta} mono`}>
              <span>{c.n} pieces</span>
              <span>
                {c.video ? "Motion" : "Still"} · {c.ratio.replace(/ /g, "")}
              </span>
            </div>
          </div>
          <div className={s.run__grid} style={{ "--cols": cols(c.ratio) } as CSSProperties}>
            {pieces(c).map((p, pi) => {
              const index = starts[ci] + pi;
              return (
                <button
                  key={p.src}
                  id={`${c.slug}-${pi + 1}`}
                  type="button"
                  className={s.piece}
                  aria-label={`Open ${p.title} for ${p.client}`}
                  onClick={() => onOpen(index)}
                >
                  <span className={s.piece__media} style={{ aspectRatio: c.ratio }}>
                    <Media p={p} ratio={c.ratio} sizes="(max-width: 860px) 50vw, 25vw" />
                    {c.video && <Play />}
                  </span>
                  <span className={s.piece__cap}>
                    <b>{p.client}</b>
                    <span>{p.title}{p.year ? ` · ${p.year}` : ""}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <div className={`${s.next} mono`}>
        <span>End of {k.short}</span>
        {next ? (
          <a href={`#d-${next.k.n}`}>
            Next · {next.k.n} {next.k.short} ↓
          </a>
        ) : (
          <a href="#contact">That’s the archive · Get in touch ↓</a>
        )}
      </div>
    </Sheet>
  );
}
