import type { ReactNode } from "react";

/**
 * The running head (eyebrow): the section name, a hairline, then one fact (a count or a date range).
 * Never an instruction, never a repeat of the headline (TYPE.md § 3).
 * `name` is a plain label unless `headingId` is given, in which case it is the sheet's <h2>.
 */
export function RunningHead({
  name,
  fact,
  headingId,
  className,
}: {
  name: ReactNode;
  fact?: ReactNode;
  headingId?: string;
  className?: string;
}) {
  return (
    <div className={className ? `eyebrow ${className}` : "eyebrow"}>
      {headingId ? (
        <h2 id={headingId} className="mono">
          {name}
        </h2>
      ) : (
        <span className="mono">{name}</span>
      )}
      {typeof fact === "string" ? <span className="mono soft">{fact}</span> : fact}
    </div>
  );
}

/** Registration marks: four + marks centred on a plate's corners. Plates only. */
export function Crosses() {
  return (
    <span className="crosses" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
