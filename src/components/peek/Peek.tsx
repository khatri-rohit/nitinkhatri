"use client";

import { createContext, use, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

type PeekApi = {
  /** Show a preview; `key` identifies the content so moving within one item doesn't re-render it. */
  show(key: string, node: ReactNode): void;
  hide(): void;
};

const PeekContext = createContext<PeekApi | null>(null);

export function usePeek(): PeekApi {
  const api = use(PeekContext);
  if (!api) throw new Error("usePeek must be used inside <PeekProvider>");
  return api;
}

/**
 * The cursor-following preview (.peek): 340px at 4:3, eased toward the pointer. Used on the Selected
 * work list rows, the linked brand names and the discipline rows. CSS hides it on touch and below 861px.
 */
export function PeekProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [content, setContent] = useState<{ key: string; node: ReactNode } | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = 0;
    let y = 0;
    let px = 0;
    let py = 0;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      px += (x - px) * 0.16;
      py += (y - py) * 0.16;
      el.style.transform = `translate(${px + 24}px, ${py - 120}px)`;
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const api = useMemo<PeekApi>(
    () => ({
      show(key, node) {
        setContent((c) => (c?.key === key ? c : { key, node }));
        setOn(true);
      },
      hide() {
        setOn(false);
      },
    }),
    [],
  );

  return (
    <PeekContext value={api}>
      {children}
      <div ref={ref} className={on ? "peek on" : "peek"} aria-hidden="true">
        {content?.node}
      </div>
    </PeekContext>
  );
}
