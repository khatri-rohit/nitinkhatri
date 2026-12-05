import type { ReactNode } from "react";

type SheetProps = {
  id?: string;
  className?: string;
  /** Stacking order: each sheet sits above the one before it. Keep it constant for a given sheet. */
  z: number;
  labelledBy?: string;
  label?: string;
  /** The covered-sheet shade. The last sheet (contact) is never covered, so it has none. */
  shade?: boolean;
  /** Hidden sheets keep their place in the DOM (see lib/sheets.tsx) and are skipped by the pins. */
  hidden?: boolean;
  children: ReactNode;
};

/** One full-screen sheet of paper: the unit of every page. */
export function Sheet({ id, className, z, labelledBy, label, shade = true, hidden, children }: SheetProps) {
  return (
    <section
      id={id}
      className={className ? `sheet ${className}` : "sheet"}
      data-sheet=""
      style={{ zIndex: z }}
      aria-labelledby={labelledBy}
      aria-label={label}
      hidden={hidden}
    >
      <div className="sheet__body" data-sheet-body="">
        {children}
      </div>
      {shade && <div className="sheet-shade" aria-hidden="true" />}
    </section>
  );
}
