import s from "./Play.module.css";

/** ▶ on a motion piece: a circle, because media controls are round. */
export function Play() {
  return (
    <span className={`play ${s.play}`} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M6 4l14 8-14 8z" />
      </svg>
    </span>
  );
}
