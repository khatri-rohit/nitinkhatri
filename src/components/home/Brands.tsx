"use client";

import { usePeek } from "@/components/peek/Peek";
import { Media } from "@/components/media/Media";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { CLIENTS, PROJECTS } from "@/content/site";
import s from "./Brands.module.css";

/** A brand links to its case study when one exists (matched on the project's client). */
const caseFor = (name: string) => PROJECTS.findIndex((p) => p.client.startsWith(name));

/**
 * 2 · Brands & companies: a display type wall of every brand, separated by soft " / ".
 * Names with a case study link to Selected work, underline on hover and show a preview. No markers.
 */
export function Brands() {
  const peek = usePeek();
  return (
    <Sheet className={`s-brands ${s.brands}`} z={2} labelledBy="brands-h">
      <RunningHead name="Brands & companies" headingId="brands-h" fact={`${CLIENTS.length} brands`} />
      <ul
        className={s.wall}
        onPointerOver={(e) => {
          const a = (e.target as Element).closest<HTMLElement>("[data-case]");
          if (!a) return peek.hide();
          const p = PROJECTS[Number(a.dataset.case)];
          peek.show(`p${a.dataset.case}`, <Media p={p.cover} ratio="4 / 3" />);
        }}
        onPointerLeave={peek.hide}
      >
        {CLIENTS.map((c) => {
          const i = caseFor(c);
          return (
            <li key={c}>
              {i >= 0 ? (
                <a href="#work" data-case={i}>
                  {c}
                </a>
              ) : (
                c
              )}
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}
