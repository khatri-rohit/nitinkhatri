/**
 * The loader ("press run") state, shared by the Loader and the sheet controller.
 * The pre-paint script in app/layout.tsx adds INTRO_CLASS to <html> on every full page load (not on
 * client-side navigation), unless the visitor prefers reduced motion. The Loader removes it when the
 * run ends; the sheet controller keeps smooth scroll stopped until then.
 */
export const INTRO_CLASS = "intro-play";
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Runs in <head> before first paint, so the page never shows before the loader covers it. */
export const PRE_PAINT_SCRIPT = `(function(){try{if(!window.matchMedia(${JSON.stringify(
  REDUCED_MOTION_QUERY,
)}).matches)document.documentElement.classList.add("${INTRO_CLASS}")}catch(e){}})();`;

const listeners = new Set<() => void>();

export function introPlaying(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains(INTRO_CLASS);
}

/** Subscribe to the end of the loader. Returns an unsubscribe function. */
export function onIntroDone(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function finishIntro(): void {
  if (!introPlaying()) return;
  document.documentElement.classList.remove(INTRO_CLASS);
  listeners.forEach((fn) => fn());
}
