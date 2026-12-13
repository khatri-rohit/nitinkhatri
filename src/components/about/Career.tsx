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
 * description, dates.
 */
export function Career() {
  const [active, setActive] = useState(0);
  const role = CAREER[active];

  return (
    <Sheet className={`s-path ${s.path}`} z={2} labelledBy="path-h">
      <RunningHead name="Career" fact="2022 to now" />
      <div className={s.head}>
        <h2 id="path-h">Many rooms. Often at once.</h2>
        <p>Studio, in-house and freelance work have overlapped since day one. Select a role to see what it involved.</p>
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
      <div className={s.detail} aria-live="polite">
        <b>{role.co}</b>
        <p>
          <strong>{role.title}.</strong> {role.text}
        </p>
        <span className="mono">{role.years}</span>
      </div>
    </Sheet>
  );
}
