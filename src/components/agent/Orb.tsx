import type { Ref } from "react";
import s from "./Orb.module.css";

/**
 * The agent: a glossy orange sphere with two eyes, a speech bubble and a heart. agent.ts moves it,
 * turns the eyes toward the pointer and puts its lines in the bubble.
 */
export function Orb({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={s.orb} aria-hidden="true">
      <div className={s.bob}>
        <div className={s.ball} data-ball="">
          <i className={s.spot} />
          <div className={s.eyes}>
            <i className={s.eye} />
            <i className={s.eye} />
          </div>
        </div>
      </div>
      <span className={s.heart}>
        <svg viewBox="0 0 24 22">
          <path d="M12 20.5 3.6 12.1a5.4 5.4 0 0 1 0-7.6 5.4 5.4 0 0 1 7.6 0l.8.8.8-.8a5.4 5.4 0 0 1 7.6 0 5.4 5.4 0 0 1 0 7.6Z" />
        </svg>
      </span>
      <span className={s.bubble} data-bubble="" />
    </div>
  );
}
