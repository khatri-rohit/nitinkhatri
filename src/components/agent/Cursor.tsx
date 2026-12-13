import type { Ref } from "react";
import s from "./Cursor.module.css";

/** A persimmon arrow with a white outline: Lucide's "mouse-pointer-2" (ISC). Its tip sits on the pointer.
 *  A manual popover, so the script can lift it above an open dialog (controller.ts, `raise`). */
export function Cursor({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={s.cursor} popover="manual" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
      </svg>
    </div>
  );
}
