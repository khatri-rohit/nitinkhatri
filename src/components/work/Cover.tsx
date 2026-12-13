import Link from "next/link";
import { Sheet } from "@/components/sheet/Sheet";
import { KindToggle } from "./KindToggle";
import { WindowTitle } from "./WindowTitle";
import { count, type DiscView, type Kind } from "./work";
import s from "./Cover.module.css";

/**
 * The Work cover, set like a poster: "ALL WORK" as a window onto the work at the head of the sheet
 * (as large as the free height allows), then at the foot a thin bar with
 * the All / Stills / Motion toggle and "Selected case studies →", and the contents in three columns (orange ID, name, dotted leader, count; formats below).
 * Contents keep all seven disciplines in place; ones with nothing in this view fade out.
 */
export function Cover({ view, kind, onKind }: { view: DiscView[]; kind: Kind; onKind: (k: Kind) => void }) {
  return (
    <Sheet className={`s-cover ${s.sheetCover}`} z={1} labelledBy="w-h">
      <WindowTitle id="w-h">All work</WindowTitle>
      <div className={s.bar}>
        <KindToggle kind={kind} onChoose={onKind} />
        <Link className="cta" href="/#work">
          Selected case studies →
        </Link>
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
