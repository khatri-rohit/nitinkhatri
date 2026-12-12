"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { introPlaying, onIntroDone } from "@/lib/intro";
import { startAgent } from "./controller";
import { Cursor } from "./Cursor";
import { Orb } from "./Orb";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/**
 * The orb agent and the cursor it watches with, on every page. Mouse and pen only: touch keeps the
 * native cursor and gets no orb. It starts when the loader ends.
 */
export function Agent() {
  const orb = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const orbEl = orb.current;
    const cursorEl = cursor.current;
    if (!orbEl || !cursorEl || !window.matchMedia(FINE_POINTER).matches) return;
    let stop: (() => void) | undefined;
    const begin = () => {
      stop = startAgent(orbEl, cursorEl, reduced);
    };
    if (introPlaying()) {
      const off = onIntroDone(begin);
      return () => {
        off();
        stop?.();
      };
    }
    begin();
    return () => stop?.();
  }, [reduced]);

  return (
    <>
      <Cursor ref={cursor} />
      <Orb ref={orb} />
    </>
  );
}
