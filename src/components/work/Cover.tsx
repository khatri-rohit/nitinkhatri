import Link from "next/link";
import type { CSSProperties } from "react";
import { Plate } from "@/components/plate/Plate";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { pieces } from "@/content/site";
import { KindToggle } from "./KindToggle";
import { count, type DiscView, type Kind } from "./work";
import s from "./Cover.module.css";

const WHAT: Record<Kind, string> = { all: "pieces", stills: "stills", motion: "films and motion pieces" };

/**
 * The Work cover: the proof strip (one frame per format, captioned with its name, ▶ for motion; hidden
 * on phones), the poster "ALL WORK", the lede, the All / Stills / Motion toggle, "Selected case studies
 * →", and the contents in three columns (orange ID, name, dotted leader, count; formats below).
 * Contents keep all nine disciplines in place; ones with nothing in this view fade out.
 */
export function Cover({ view, kind, onKind }: { view: DiscView[]; kind: Kind; onKind: (k: Kind) => void }) {
  const shown = view.filter((x) => x.cats.length);
  const fmts = shown.flatMap((x) => x.cats);
  const total = shown.reduce((a, x) => a + count(x.cats), 0);

  return (
    <Sheet className={`s-cover ${s.sheetCover}`} z={1} labelledBy="w-h">
      <RunningHead name="Archive" fact="2022 — 2026" />
      <div className={`${s.proof} mono`} style={{ "--n": fmts.length } as CSSProperties}>
        {fmts.map((c) => {
          const first = pieces(c)[0];
          return (
            <a key={c.slug} href={`#${c.slug}`} aria-label={`${c.name}, ${c.n} pieces`}>
              <span className={s.fr}>
                <Plate art={first.art} c={first.c} sizes="(max-width: 860px) 56px, 8vw" />
              </span>
              <span className={s.cap}>
                {c.video ? "▶ " : ""}
                {c.name}
              </span>
            </a>
          );
        })}
      </div>
      <div className={s.cover}>
        <h1 id="w-h">All work</h1>
        <div className={s.side}>
          <p className={s.lede}>
            {total} {WHAT[kind]} across {fmts.length} formats, filed by discipline.
          </p>
          <KindToggle kind={kind} onChoose={onKind} />
          <Link className="cta" href="/#work">
            Selected case studies →
          </Link>
        </div>
      </div>
      <nav className={s.contents} aria-labelledby="toc-h">
        <div className={`${s.contents__head} mono`}>
          <span id="toc-h">Contents</span>
          <span className="soft">By discipline · pieces</span>
        </div>
        <ol className={`${s.toc} mono`}>
          {view.map(({ k, cats }) => {
            const n = count(cats);
            const inner = (
              <>
                <span className={s.n}>{k.n}</span>
                <span className={s.nm}>{k.short}</span>
                <i className={s.lead} />
                <span className={s.ct}>{n || "—"}</span>
                <span className={s.fm}>{cats.length ? cats.map((c) => c.name).join(" · ") : "None in this view"}</span>
              </>
            );
            return (
              <li key={k.n}>
                {n ? (
                  <a href={`#d-${k.n}`}>{inner}</a>
                ) : (
                  <span className={s.off} aria-disabled="true">
                    {inner}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </Sheet>
  );
}
