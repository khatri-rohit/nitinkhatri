import Link from "next/link";
import { Media } from "@/components/media/Media";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { CATS, STILL_RUN, catBy, pieces, type Format, type FormatSlug, type Piece } from "@/content/site";
import s from "./Archive.module.css";

const ALL = CATS.flatMap((c) => pieces(c).map((p) => ({ p, c })));
type Item = { p: Piece; c: Format };

/** The films in the strips, CGI first. They play by themselves, so keep the files light. */
const clip = (slug: FormatSlug, n: number): Item => ({ p: pieces(catBy(slug))[n - 1], c: catBy(slug) });
const TOP_CLIPS = [clip("cgi-ads", 1), clip("scenes-3d", 1), clip("video-ads", 2), clip("event-films", 1)];
const BOTTOM_CLIPS = [clip("cgi-ads", 4), clip("scenes-3d", 2), clip("cgi-ads", 7), clip("explainers", 1)];

/** Spread the films evenly through the stills, the first one near the start. */
const weave = (stills: Item[], clips: Item[]) => {
  const out = [...stills];
  const step = stills.length / clips.length;
  for (let i = clips.length - 1; i >= 0; i--) out.splice(Math.floor(i * step) + 1, 0, clips[i]);
  return out;
};

/** One still from each run in turn, so every format shows. */
const TOP = weave(STILL_RUN.filter((_, i) => i % 2 === 0).slice(0, 14), TOP_CLIPS);
const BOTTOM = weave(STILL_RUN.filter((_, i) => i % 2 === 1).slice(0, 14), BOTTOM_CLIPS);

/** One frame of a filmstrip; it opens that format on the work page. */
function Tile({ p, c }: Item) {
  // A tile is as wide as its shape times a row's height (about a third of the screen): ask for that and no more.
  const [rw, rh] = c.ratio.split("/").map(parseFloat);
  return (
    <Link href={`/work?c=${c.slug}`} style={{ aspectRatio: c.ratio }} tabIndex={-1}>
      <Media p={p} ratio={c.ratio} sizes={`${Math.ceil((rw / rh) * 34)}vh`} auto />
      <span>{c.name}</span>
    </Link>
  );
}

/** A strip holds its frames twice, so the -50% loop is seamless. */
function Strip({ items, rev }: { items: Item[]; rev?: boolean }) {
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
 * 5 · Archive: the statement "190 pieces across flyers, feeds, films, booths and screens." and
 * "Browse all work →"; two filmstrips fill the rest of the sheet edge to edge (left at 80s, right at
 * 95s), stills with CGI and video clips playing among them. They never stop.
 */
export function Archive() {
  return (
    <Sheet className={`s-archive ${s.archive}`} z={5} labelledBy="arc-h">
      <RunningHead name="Archive" fact="2022 to 2026" />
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
