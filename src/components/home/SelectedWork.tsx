"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { usePeek } from "@/components/peek/Peek";
import { Media } from "@/components/media/Media";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { DISCIPLINES, PROJECTS } from "@/content/site";
import { replaceQuery, useInitialSearch } from "@/lib/hooks";
import { useSheets } from "@/lib/sheets";
import s from "./SelectedWork.module.css";

type View = "list" | "grid";

/** "All" plus every discipline that at least one project uses. */
const FILTERS: string[] = ["All", ...DISCIPLINES.filter((d) => PROJECTS.some((p) => p.d.includes(d)))];
const countFor = (d: string) => (d === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.d.some((x) => x === d)).length);

/**
 * 3 · Selected work: discipline filters (text buttons with counts, underline on the active one) and a
 * List / Grid toggle (segmented). List columns: client, project, disciplines, year. The rows share the
 * sheet height, one track per project, and hold their place when filtered. Kept in ?d= and ?view=.
 * Case studies aren't built yet (decision log § 8.2): rows show the hover band and preview, and a
 * click does nothing.
 */
export function SelectedWork() {
  const sheets = useSheets();
  const peek = usePeek();
  const search = useInitialSearch();
  const initial = useMemo(() => {
    const q = new URLSearchParams(search);
    const d = q.get("d");
    return {
      filter: d && FILTERS.includes(d) ? d : "All",
      view: (q.get("view") === "grid" ? "grid" : "list") as View,
    };
  }, [search]);
  const [chosen, setChosen] = useState<{ filter?: string; view?: View }>({});
  const filter = chosen.filter ?? initial.filter;
  const view = chosen.view ?? initial.view;

  const choose = (next: { filter?: string; view?: View }) => {
    const f = next.filter ?? filter;
    const v = next.view ?? view;
    setChosen({ filter: f, view: v });
    const q = new URLSearchParams();
    if (f !== "All") q.set("d", f);
    if (v !== "list") q.set("view", v);
    replaceQuery(q);
  };

  // The sheet's height changed, so the pins below it move.
  useEffect(() => {
    sheets.refresh();
  }, [filter, view, sheets]);

  const items = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => filter === "All" || p.d.some((x) => x === filter));

  return (
    <Sheet id="work" className={`s-work ${s.work}`} z={3} labelledBy="idx-h">
      <RunningHead
        name="Selected work"
        headingId="idx-h"
        fact={`${items.length} case ${items.length === 1 ? "study" : "studies"}`}
      />
      <div className={s.bar}>
        <div className={s.chips} role="group" aria-label="Filter by discipline">
          {FILTERS.map((d) => (
            <button key={d} type="button" aria-pressed={d === filter} onClick={() => choose({ filter: d })}>
              {d}
              <sup>{countFor(d)}</sup>
            </button>
          ))}
        </div>
        <div className="seg mono" role="group" aria-label="View">
          {(["list", "grid"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => choose({ view: v })}>
              {v === "list" ? "List" : "Grid"}
            </button>
          ))}
        </div>
      </div>
      <ol
        className={view === "grid" ? `${s.list} ${s["is-grid"]}` : s.list}
        style={{ "--rows": PROJECTS.length } as CSSProperties}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) e.preventDefault(); // case studies not built yet
        }}
        onPointerOver={(e) => {
          const r = (e.target as Element).closest<HTMLElement>("[data-i]");
          if (!r || view !== "list") return;
          const p = PROJECTS[Number(r.dataset.i)];
          peek.show(`p${r.dataset.i}`, <Media p={p.cover} ratio="4 / 3" />);
        }}
        onPointerLeave={peek.hide}
      >
        {items.map(({ p, i }) => (
          <li key={p.slug}>
            <a className={s.row} href="#" data-i={i}>
              <span className={s.row__thumb}>
                <Media p={p.cover} ratio="1 / 1" />
              </span>
              <span className={s.row__client}>{p.client}</span>
              <span className={s.row__title}>{p.title}</span>
              <span className={s.row__d}>{p.d.join(", ")}</span>
              <span className={s.row__y}>{p.year || "—"}</span>
            </a>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
