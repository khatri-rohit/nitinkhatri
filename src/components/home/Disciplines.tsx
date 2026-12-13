import Link from "next/link";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { CATS, DISC, catBy } from "@/content/site";
import s from "./Disciplines.module.css";

/**
 * 4 · Disciplines: seven rows (ID, name, description, format tags with counts) on one shared track set.
 * Each row opens that discipline's sheet on the work page (/work?d=NN).
 */
export function Disciplines() {
  return (
    <Sheet id="disciplines" className={`s-disc ${s.discSheet}`} z={4} labelledBy="disc-h">
      <RunningHead name="Disciplines" headingId="disc-h" fact={`${CATS.length} formats`} />
      <ol className={s.disc}>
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
