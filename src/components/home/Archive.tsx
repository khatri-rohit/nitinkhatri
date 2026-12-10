import Link from "next/link";
import { Media } from "@/components/media/Media";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { CATS, pieces, type Format, type Piece } from "@/content/site";
import s from "./Archive.module.css";

const ALL = CATS.flatMap((c) => pieces(c).map((p) => ({ p, c })));
/** The strips take one still from each run in turn, so every format shows and no film loads here. */
const STILLS = ALL.filter(({ c }) => !c.video)
  .map((x) => ({ ...x, i: pieces(x.c).indexOf(x.p) }))
  .sort((a, b) => a.i - b.i);
const TOP = STILLS.filter((_, i) => i % 2 === 0).slice(0, 18);
const BOTTOM = STILLS.filter((_, i) => i % 2 === 1).slice(0, 18);

/** One frame of a filmstrip; it opens that format on the work page. */
function Tile({ p, c }: { p: Piece; c: Format }) {
  return (
    <Link href={`/work?c=${c.slug}`} style={{ aspectRatio: c.ratio }} tabIndex={-1}>
      <Media p={p} ratio={c.ratio} sizes="(max-width: 860px) 50vw, 30vw" />
      <span>{c.name}</span>
    </Link>
  );
}

/** A strip holds its frames twice, so the -50% loop is seamless. */
function Strip({ items, rev }: { items: { p: Piece; c: Format }[]; rev?: boolean }) {
  return (
    <div className={rev ? `${s.strip} ${s.rev}` : s.strip}>
      {items.map((it, i) => (
        <Tile key={`a${i}`} {...it} />
      ))}
      {items.map((it, i) => (
        <Tile key={`b${i}`} {...it} />
      ))}
    </div>
  );
}

/**
 * 5 · Archive: the statement "176 pieces across flyers, feeds, films, booths and screens." and
 * "Browse all work →"; two filmstrips fill the rest of the sheet edge to edge (left at 80s, right at
 * 95s). Hover pauses both.
 */
export function Archive() {
  return (
    <Sheet className={`s-archive ${s.archive}`} z={5} labelledBy="arc-h">
      <RunningHead name="Archive" fact="2022 — 2026" />
      <div className={s.head}>
        <p id="arc-h">
          <b>{ALL.length}</b> pieces across flyers, feeds, films, booths and screens.
        </p>
        <Link className="cta" href="/work">
          Browse all work →
        </Link>
      </div>
      <div className={s.strips}>
        <Strip items={TOP} />
        <Strip items={BOTTOM} rev />
      </div>
    </Sheet>
  );
}
