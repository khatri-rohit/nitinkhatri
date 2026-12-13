import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { CLIENTS, PROJECTS } from "@/content/site";
import s from "./Brands.module.css";

/** A brand links to its case study when one exists (matched on the project's client). */
const caseFor = (name: string) => PROJECTS.findIndex((p) => p.client.startsWith(name));

/**
 * 2 · Brands & companies: a display type wall of every brand, separated by soft " / ".
 * Every name turns persimmon with the same underline sweep on hover; the ones with a case study are links and go to Selected work.
 * No markers, no previews.
 */
export function Brands() {
  return (
    <Sheet className={`s-brands ${s.brands}`} z={2} labelledBy="brands-h">
      <RunningHead name="Brands & companies" headingId="brands-h" fact={`${CLIENTS.length} brands`} />
      <ul className={s.wall}>
        {CLIENTS.map((c) => {
          const i = caseFor(c);
          return (
            <li key={c}>
              {i >= 0 ? (
                <a href="#work" data-case={i}>
                  {c}
                </a>
              ) : (
                <span className={s.plain}>{c}</span>
              )}
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}
