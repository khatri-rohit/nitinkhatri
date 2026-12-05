"use client";

import Link from "next/link";
import { usePeek } from "@/components/peek/Peek";
import { Plate } from "@/components/plate/Plate";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { CATS, DISC, catBy, pieces } from "@/content/site";
import s from "./Disciplines.module.css";

/**
 * 4 · Disciplines: nine rows (ID, name, description, format tags with counts) on one shared track set.
 * Each row opens that discipline's sheet on the work page (/work?d=NN).
 */
export function Disciplines() {
  const peek = usePeek();
  return (
    <Sheet id="disciplines" className={`s-disc ${s.discSheet}`} z={4} labelledBy="disc-h">
      <RunningHead name="Disciplines" headingId="disc-h" fact={`${CATS.length} formats`} />
      <ol
        className={s.disc}
        onPointerOver={(e) => {
          const r = (e.target as Element).closest<HTMLElement>("[data-disc]");
          if (!r) return;
          const d = DISC.find((k) => k.n === r.dataset.disc);
          if (!d) return;
          const piece = pieces(catBy(d.cats[0]))[0];
          peek.show(`d${d.n}`, <Plate art={piece.art} c={piece.c} />);
        }}
        onPointerLeave={peek.hide}
      >
        {DISC.map((d) => (
          <li key={d.n}>
            <Link className={s.disc__row} href={`/work?d=${d.n}`} data-disc={d.n}>
              <span className={s.disc__n}>{d.n}</span>
              <span className={s.disc__name}>{d.name}</span>
              <span className={s.disc__desc}>{d.desc}</span>
              <span className={s.disc__formats}>
                {d.cats.map((slug) => {
                  const c = catBy(slug);
                  return (
                    <span key={slug}>
                      {c.name} <b>{c.n}</b>
                    </span>
                  );
                })}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
