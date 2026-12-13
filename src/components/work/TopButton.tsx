"use client";

import { useSheets } from "@/lib/sheets";
import s from "./TopButton.module.css";

/**
 * The floating ↑: fixed bottom-right once the page is scrolled past the cover, back to the top on
 * click. Shows from the first discipline sheet on, contact included (the rail hides there, this doesn't).
 */
export function TopButton({ on }: { on: boolean }) {
  const sheets = useSheets();
  return (
    <button
      type="button"
      className={on ? `${s.top} ${s.on}` : s.top}
      aria-label="Back to top"
      aria-hidden={!on}
      inert={!on}
      onClick={() => sheets.scrollTop()}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 5l7 7-1.4 1.4L13 8.8V20h-2V8.8l-4.6 4.6L5 12z" />
      </svg>
    </button>
  );
}
