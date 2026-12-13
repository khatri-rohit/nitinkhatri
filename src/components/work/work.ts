import { DISC, catBy, pieces, type Discipline, type Format, type Piece } from "@/content/site";

export type Kind = "all" | "stills" | "motion";
export const KINDS: readonly (readonly [Kind, string])[] = [
  ["all", "All"],
  ["stills", "Stills"],
  ["motion", "Motion"],
];
export const isKind = (k: string | null): k is Kind => KINDS.some(([x]) => x === k);

export const fits = (kind: Kind, c: Format) => kind === "all" || (kind === "motion") === !!c.video;

/** A discipline with only the formats that match the All / Stills / Motion switch. */
export type DiscView = { k: Discipline; cats: Format[] };

/** All seven disciplines, in order; ones with no formats in this view have `cats: []`. */
export const viewFor = (kind: Kind): DiscView[] =>
  DISC.map((k) => ({ k, cats: k.cats.map(catBy).filter((c) => fits(kind, c)) }));

export const kindOf = (cats: Format[]) => {
  const v = cats.filter((c) => c.video).length;
  return v === 0 ? "Stills" : v === cats.length ? "Motion" : "Stills + motion";
};

export const count = (cats: Format[]) => cats.reduce((a, c) => a + c.n, 0);

/** Grid columns from the format's aspect ratio: tall → 4, wide → 2, otherwise 3. */
export const cols = (ratio: string) => {
  const [w, h] = ratio.split("/").map(parseFloat);
  const r = w / h;
  return r < 0.7 ? 4 : r > 1.4 ? 2 : 3;
};

export type FlatPiece = { p: Piece; c: Format; k: Discipline };

/** Every piece in the current view, in page order: the viewer steps through these. */
export const flatten = (view: DiscView[]): FlatPiece[] =>
  view.flatMap(({ k, cats }) => cats.flatMap((c) => pieces(c).map((p) => ({ p, c, k }))));

export const pad = (n: number) => String(n).padStart(2, "0");
