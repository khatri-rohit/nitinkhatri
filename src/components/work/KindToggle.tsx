"use client";

import { KINDS, type Kind } from "./work";
import s from "./KindToggle.module.css";

export function KindToggle({ kind, onChoose, inRail }: { kind: Kind; onChoose: (k: Kind) => void; inRail?: boolean }) {
  return (
    <div className={inRail ? `${s.kind} ${s.inRail}` : `${s.kind} mono`} role="group" aria-label="Show">
      {KINDS.map(([k, label]) => (
        <button key={k} type="button" aria-pressed={k === kind} onClick={() => onChoose(k)}>
          {label}
        </button>
      ))}
    </div>
  );
}
