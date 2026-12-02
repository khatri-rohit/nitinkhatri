import type { CSSProperties, ReactNode } from "react";

/** North-east arrow used on call-to-action links. */
export function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 13 13 3M13 3H6M13 3v7" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Text that rolls up to a duplicate copy when its parent link is hovered (see `.roll` in CSS). */
export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/** Printer's registration crosshair. */
export function Cross({ style }: { style: CSSProperties }) {
  return <span className="cross" style={style} aria-hidden="true" />;
}
