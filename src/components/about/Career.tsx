"use client";

import { useState } from "react";
import { RunningHead } from "@/components/sheet/RunningHead";
import { Sheet } from "@/components/sheet/Sheet";
import { CAREER, CAREER_END, CAREER_START } from "@/content/site";
import s from "./Career.module.css";

const pct = (y: number) => ((y - CAREER_START) / (CAREER_END - CAREER_START)) * 100;
const YEARS = Array.from({ length: CAREER_END - CAREER_START }, (_, i) => CAREER_START + i);

/**
 * 2 · Career: a Gantt chart. A hatched "Before 2022" column, the 2022–2026 axis, one bar per role
 * carrying the company only (a bar too short for its name shows it just past its end), an orange tab
 * on a current role. Hover, focus or press a bar to read the detail line: company, title in bold,
 * description, dates. Every role's line is always there, stacked in one place with only the active one
 * visible, so the space fits the longest and nothing moves when the role changes.
 *
 * Phones and tablets get their own version instead of a squeezed chart: one row per role with the company, the
 * dates, the title and a thin track that still shows where the roles overlap. No descriptions, nothing to press.
 */
export function Career() {
  const [active, setActive] = useState(0);

  return (
    <Sheet className={`s-path ${s.path}`} z={2} labelledBy="path-h">
      <RunningHead name="Career" fact="2022 to now" />
      <div className={s.head}>
        <h2 id="path-h">Many rooms. Often at once.</h2>
        <p>Studio, in-house and freelance work have overlapped since day one. <span className={s.wide}>Select a role to see what it involved.</span></p>
      </div>
      <div className={s.chart}>
        <div className={s.before}>
          <span className="mono soft">Before 2022</span>
          <div>
            <b>Self-taught, by making.</b>
            <p>Sketchbooks first, then edits, posters and 3D, long before the job titles.</p>
          </div>
        </div>
        <div className={s.lanes}>
          {CAREER.map((r, i) => {
            const width = pct(r.to) - pct(r.from);
            const cls = [s.bar, r.now && s.now, width < 9 && s.narrow, i === active && s["is-on"]].filter(Boolean).join(" ");
            return (
              <div key={r.co} className={s.lane}>
                <button
                  type="button"
                  className={cls}
                  style={{ left: `${pct(r.from)}%`, width: `${width}%` }}
                  aria-pressed={i === active}
                  data-agent="career"
                  onPointerOver={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <b>{r.co}</b>
                </button>
              </div>
            );
          })}
        </div>
        <div className={s.axis} aria-hidden="true">
          {YEARS.map((y) => (
            <span key={y} className="mono">
              {y}
            </span>
          ))}
        </div>
      </div>
      <div className={s.details} aria-live="polite">
        {CAREER.map((r, i) => (
          <div key={r.co} className={i === active ? `${s.detail} ${s.shown}` : s.detail}>
            <b>{r.co}</b>
            <p>
              <strong>{r.title}.</strong> {r.text}
            </p>
            <span className="mono">{r.years}</span>
          </div>
        ))}
      </div>
      <ol className={s.story}>
        {CAREER.map((r) => (
          <li key={r.co}>
            <b>{r.co}</b>
            <span className="mono">{r.years}</span>
            <p>{r.title}</p>
            <div className={s.track} aria-hidden="true">
              <i className={r.now ? s.current : undefined} style={{ left: `${pct(r.from)}%`, width: `${pct(r.to) - pct(r.from)}%` }} />
            </div>
          </li>
        ))}
        <li>
          <b>Self-taught, by making</b>
          <span className="mono">Before 2022</span>
        </li>
      </ol>
    </Sheet>
  );
}
