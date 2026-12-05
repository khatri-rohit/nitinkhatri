"use client";

import { useSyncExternalStore } from "react";
import { REDUCED_MOTION_QUERY } from "./intro";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True when the visitor prefers reduced motion. False on the server and during hydration. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

const noSubscribe = () => () => {};

/**
 * The query string the page was opened with, read once on the client after hydration.
 * The pages are prerendered, so the server (and the hydration pass) see "" and render the default
 * view; React then re-renders with the real query. Components keep their own state for later changes
 * and write it back with history.replaceState.
 */
export function useInitialSearch(): string {
  return useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
}

/** Replace the query string without a navigation, keeping the hash. */
export function replaceQuery(q: URLSearchParams): void {
  const qs = q.toString();
  // Next.js patches history.replaceState and keeps its router state, so null is correct here.
  window.history.replaceState(null, "",(qs ? `?${qs}` : window.location.pathname) + window.location.hash);
}
