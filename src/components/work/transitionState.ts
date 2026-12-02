/**
 * Set by the work transition just before it navigates to the gallery, and read once by the
 * gallery when it mounts: if the visitor arrived through the transition, the gallery portrait
 * starts already assembled instead of replaying the fly-in they just watched.
 */
const state = { viaTransition: false };

export function markArrivingViaTransition() {
  state.viaTransition = true;
}

export function consumeArrivedViaTransition(): boolean {
  const value = state.viaTransition;
  state.viaTransition = false;
  return value;
}
