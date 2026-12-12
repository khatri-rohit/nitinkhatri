import type { Ref } from "react";
import s from "./Cursor.module.css";

/** The macOS arrow in light orange. The arrow's tip (2, 1 in the SVG) sits on the pointer. */
export function Cursor({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={s.cursor} aria-hidden="true">
      <svg viewBox="0 0 20 24">
        <path d="M2 1 2 18.2 6.1 14.6 8.6 20.4 11.3 19.2 8.8 13.6 14.4 13.6Z" />
      </svg>
    </div>
  );
}
