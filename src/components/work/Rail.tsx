"use client";

import { useEffect, useRef } from "react";
import { KindToggle } from "./KindToggle";
import type { DiscView, Kind } from "./work";
import s from "./Rail.module.css";

/**
 * The rail: a docked bottom pill index of the disciplines in view, the current one named, plus the
 * kind toggle. It shows only between the first discipline sheet and the contact sheet.
 */
export function Rail({
  shown,
  current,
  on,
  kind,
  onKind,
}: {
  shown: DiscView[];
  current: string | null;
  on: boolean;
  kind: Kind;
  onKind: (k: Kind) => void;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  // Keep the current entry in view when the index overflows (phones).
  useEffect(() => {
    if (on) listRef.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [on, current]);

  return (
    <nav className={on ? `${s.rail} ${s.on} mono` : `${s.rail} mono`} aria-label="Disciplines" aria-hidden={!on} inert={!on}>
      <ol ref={listRef}>
        {shown.map(({ k }) => (
          <li key={k.n}>
            <a href={`#d-${k.n}`} aria-current={k.n === current ? "location" : undefined}>
              {k.n}
              <span className={s.nm}>{k.short}</span>
            </a>
          </li>
        ))}
      </ol>
      <span className={s.sep} aria-hidden="true" />
      <KindToggle kind={kind} onChoose={onKind} inRail />
    </nav>
  );
}
