export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export const INTRO_STORAGE_KEY = "nk-intro";

export function markIntroSeen(): void {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // Storage can be blocked (private mode); the intro just plays again next load.
  }
}

/**
 * Runs in <head> before first paint, so the page never flashes un-animated content.
 * - `motion-ready`: hides hero lines until GSAP reveals them (CSS failsafe shows them at 3.2s).
 * - `intro-play`: shows the intro overlay, once per browser session, only on the home page
 *   and only when the URL does not point at a section.
 */
export const PRE_PAINT_SCRIPT = `(function(){try{var d=document.documentElement;if(window.matchMedia(${JSON.stringify(
  REDUCED_MOTION_QUERY,
)}).matches)return;d.classList.add("motion-ready");var h=location.hash.slice(1);if(location.pathname!=="/"||(h&&h!=="top")){try{sessionStorage.setItem("${INTRO_STORAGE_KEY}","1")}catch(e){}return}if(!sessionStorage.getItem("${INTRO_STORAGE_KEY}"))d.classList.add("intro-play")}catch(e){}})();`;
