import type { Ref } from "react";
import s from "./Orb.module.css";

/**
 * The agent: a glass sphere with two eyes, the shadow it floats over, a speech bubble, and the layer its
 * hearts fly in. Only markup: controller.ts finds the parts by their data attributes and moves them.
 */
export function Orb({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} aria-hidden="true">
      <div className={s.hearts} data-hearts="">
        <svg viewBox="0 0 24 22">
          <path d="M12 20.5 3.6 12.1a5.4 5.4 0 0 1 0-7.6 5.4 5.4 0 0 1 7.6 0l.8.8.8-.8a5.4 5.4 0 0 1 7.6 0 5.4 5.4 0 0 1 0 7.6Z" />
          <path d="M5 8.6a3 3 0 0 1 2.4-3.1" />
        </svg>
      </div>
      <div className={s.orb} data-orb="">
        <div className={s.shadow} data-shadow="" />
        <div className={s.float} data-float="">
          <div className={s.ball} data-ball="">
            <canvas />
          </div>
          <div className={s.eyes} data-eyes="">
            <i className={s.eye} />
            <i className={s.eye} />
          </div>
        </div>
        <span className={s.bubble} data-bubble="" />
      </div>
    </div>
  );
}
