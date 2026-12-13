import gsap from "gsap";
import { AGENT_LINES } from "@/content/agent";
import { createHearts } from "./hearts";
import { createGlass } from "./orb-shader";

/** Hold the pointer this still, for this long, on a `data-agent` element and the orb says a line. */
const HOLD_PX = 6;
const HOLD_MS = 600;
const SAY_S = 4;
/** Seconds the orb hovers in one place before it drifts to the next. */
const DWELL_S = [3.5, 6.5] as const;
/** Room kept between the orb and the edges of the window: enough for the hover and its shadow. */
const EDGE = 28;
/** Speed, in px/s, at which the squash and the colour wash are at their strongest. */
const FULL_SPEED = 520;

type Point = { x: number; y: number };

const between = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
/** How far to close a gap this frame, at any frame rate. `tau`: seconds to close about two thirds. */
const ease = (dt: number, tau: number) => 1 - Math.exp(-dt / tau);

/** One axis of the orb's path: a lead glides to the goal and the body follows it, critically damped. */
function createAxis(start: number, smooth: number) {
  const axis = { goal: start, lead: start, at: start, v: 0 };
  return {
    axis,
    step(dt: number) {
      axis.lead += (axis.goal - axis.lead) * ease(dt, 0.55);
      const omega = 2 / smooth;
      const x = omega * dt;
      const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
      const gap = axis.at - axis.lead;
      const temp = (axis.v + omega * gap) * dt;
      axis.v = (axis.v - omega * temp) * decay;
      axis.at = axis.lead + (gap + temp) * decay;
    },
    jump(to: number) {
      axis.goal = axis.lead = axis.at = to;
      axis.v = 0;
    },
  };
}

/** The last line said per key, so the orb never repeats itself back to back. */
const said = new Map<string, string>();

function lineFor(key: string): string {
  const fresh = (AGENT_LINES[key] ?? []).filter((line) => line !== said.get(key));
  const line = fresh[Math.floor(Math.random() * fresh.length)] ?? "";
  said.set(key, line);
  return line;
}

/** How dark the page is at a point, 0..1: the first opaque background under it, pictures count as dark. */
function darknessAt(x: number, y: number): number {
  for (let el = document.elementFromPoint(x, y); el; el = el.parentElement) {
    if (el.matches("img, video, canvas:not(.binary__canvas)")) return 0.7;
    const color = getComputedStyle(el).backgroundColor;
    const [r, g, b, a = 1] = (color.match(/[\d.]+(?:e-?\d+)?/g) ?? []).map(Number);
    if (b === undefined || a < 0.5) continue;
    const unit = color.startsWith("rgb") ? 255 : 1;
    return clamp(1 - (0.2126 * r + 0.7152 * g + 0.0722 * b) / unit, 0, 1);
  }
  return 0;
}

/**
 * Runs the orb and the cursor. One loop on the GSAP ticker owns everything that moves on the orb, so
 * nothing ever restarts or fights: it hovers, drifts between random places near the edges, changes colour
 * with its speed, its place and what it is over, and looks at the pointer. It never goes to the pointer.
 * A click anywhere makes it throw hearts there. Holding the pointer on a `data-agent` element makes it
 * say a line from where it is. `still` (reduced motion) keeps it in one place, without hover or flight.
 */
export function startAgent(root: HTMLElement, cursor: HTMLElement, still: boolean): () => void {
  const part = (name: string) => {
    const el = root.querySelector<HTMLElement>(`[data-${name}]`);
    if (!el) throw new Error(`The orb has no [data-${name}]`);
    return el;
  };
  const orb = part("orb");
  const float = part("float");
  const shadow = part("shadow");
  const ball = part("ball");
  const eyes = part("eyes");
  const bubble = part("bubble");
  const hearts = createHearts(part("hearts"), still);
  const html = document.documentElement;
  const size = orb.offsetWidth;

  const canvas = ball.querySelector("canvas");
  const glass = canvas && createGlass(canvas, () => ball.removeAttribute("data-gl"));
  glass?.resize(size);
  ball.toggleAttribute("data-gl", Boolean(glass));

  const inX = (x: number) => clamp(x, EDGE, Math.max(EDGE, window.innerWidth - size - EDGE));
  const inY = (y: number) => clamp(y, EDGE, Math.max(EDGE, window.innerHeight - size * 1.4 - EDGE));

  // Different speeds on each axis bend the path into a curve.
  const ax = createAxis(inX(window.innerWidth * 0.78), 0.75);
  const ay = createAxis(inY(window.innerHeight * 0.66), 1.05);
  const { axis: X } = ax;
  const { axis: Y } = ay;

  let time = 0;
  let moveAt = between(1.5, 3);
  let blinkAt = between(2, 4);
  let toneAt = 0;
  let quietAt = 0;
  let speaking = false;

  let energy = 0;
  let phase = 0.9;
  let dark = darknessAt(X.at + size / 2, Y.at + size / 2);
  let darkGoal = dark;
  let lookX = 0;
  let lookY = 0;
  let puff = 0; // the small swell when it throws a heart
  let puffV = 0;

  let pointer: Point | null = null;
  let rest: Point | null = null;
  let target: Element | null = null;
  let hold = 0;

  /** A random place in the band around the edges, away from the pointer and from here. */
  const wander = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 12; i++) {
      const side = Math.random() < 0.5;
      const x = inX(side ? (Math.random() < 0.5 ? between(0, 0.1) : between(0.82, 1)) * w : between(0.08, 0.86) * w);
      const y = inY(side ? between(0.12, 0.85) * h : (Math.random() < 0.3 ? between(0.1, 0.16) : between(0.72, 0.88)) * h);
      const farFromPointer = !pointer || Math.hypot(x + size / 2 - pointer.x, y + size / 2 - pointer.y) > size * 2.5;
      if (farFromPointer && Math.hypot(x - X.at, y - Y.at) > size * 2.5) {
        X.goal = x;
        Y.goal = y;
        return;
      }
    }
  };

  const hush = () => {
    if (!speaking) return;
    speaking = false;
    orb.removeAttribute("data-say");
    moveAt = time + between(1, 2.5);
  };

  const say = (el: Element) => {
    const line = lineFor(el.getAttribute("data-agent") ?? "");
    if (!line) return;
    // Glide to a stop instead of carrying the bubble across the page.
    X.goal = inX(X.at + X.v * 0.35);
    Y.goal = inY(Y.at + Y.v * 0.35);
    bubble.textContent = line;
    orb.toggleAttribute("data-left", X.goal + size / 2 > window.innerWidth / 2);
    orb.setAttribute("data-say", "");
    speaking = true;
    quietAt = time + SAY_S;
  };

  const frame = (_: number, deltaMs: number) => {
    const dt = Math.min(deltaMs / 1000, 0.05); // a tab that was asleep picks up where it left off
    time += dt;

    if (speaking && time > quietAt) hush();
    if (!still && !speaking && time > moveAt) {
      wander();
      moveAt = time + between(...DWELL_S) + 2;
    }
    ax.step(dt);
    ay.step(dt);
    const cx = X.at + size / 2;
    const cy = Y.at + size / 2;
    const speed = Math.hypot(X.v, Y.v);
    const pace = Math.min(speed / FULL_SPEED, 1);

    // Hover: two slow waves that never line up, so the bob does not look like a loop.
    const bob = still ? 0 : Math.sin(time * 1.57) * 7 + Math.sin(time * 0.83 + 1) * 3;
    const sway = still ? 0 : Math.sin(time * 1.02 + 2) * 3.5;
    const tilt = (still ? 0 : Math.sin(time * 1.02 + 0.6) * 3) + clamp(X.v / 60, -9, 9);

    puffV += (-170 * puff - 13 * puffV) * dt;
    puff += puffV * dt;
    const stretch = pace * 0.09 * (speed > 1 ? (X.v * X.v - Y.v * Y.v) / (speed * speed) : 0);

    orb.style.transform = `translate3d(${X.at.toFixed(2)}px, ${Y.at.toFixed(2)}px, 0)`;
    float.style.transform = `translate3d(${sway.toFixed(2)}px, ${bob.toFixed(2)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${(1 + stretch + puff).toFixed(4)}, ${(1 - stretch + puff * 0.7).toFixed(4)})`;
    // Higher up, the shadow spreads and fades. Over dark sheets there is nothing for it to fall on.
    const low = (bob + 10) / 20;
    shadow.style.transform = `translate3d(${(sway * 0.4).toFixed(2)}px, 0, 0) scale(${(1.12 - low * 0.3).toFixed(3)})`;
    shadow.style.opacity = ((0.45 + low * 0.45) * (1 - dark * 0.8) * (1 - pace * 0.35)).toFixed(3);

    // Eyes: on the pointer; with none, the way it is going.
    const gx = pointer ? pointer.x - cx : X.v;
    const gy = pointer ? pointer.y - cy : Y.v;
    const reach = Math.hypot(gx, gy);
    const pull = reach > 1 ? (Math.min(reach / (pointer ? size : 200), 1) * size * 0.1) / reach : 0;
    lookX += (gx * pull - lookX) * ease(dt, 0.09);
    lookY += (gy * pull - lookY) * ease(dt, 0.09);
    if (!still && time > blinkAt + 0.16) blinkAt = time + between(2.5, 4.5);
    const shut = time > blinkAt ? Math.sin((Math.PI * (time - blinkAt)) / 0.16) : 0;
    eyes.style.transform = `translate3d(${lookX.toFixed(2)}px, ${lookY.toFixed(2)}px, 0) scaleY(${(1 - Math.max(0, shut) * 0.9).toFixed(3)})`;

    if (!glass) return;
    if (time > toneAt) {
      toneAt = time + 0.2;
      darkGoal = darknessAt(cx, cy);
    }
    dark += (darkGoal - dark) * ease(dt, 0.35);
    energy += (pace - energy) * ease(dt, pace > energy ? 0.25 : 0.7);
    if (!still) phase += (0.16 + pace * 1.5) * dt;
    glass.draw({ x: (cx / window.innerWidth) * 2 - 1, y: 1 - (cy / window.innerHeight) * 2, energy, phase, dark });
  };

  /** Swap to the browser's own cursor. Never both: the custom one goes as the native one comes back. */
  const goNative = () => {
    html.classList.remove("agent-cursor");
    cursor.removeAttribute("data-on");
  };

  /**
   * An open modal dialog sits in the browser's top layer, above any z-index. The last
   * thing to enter that layer is on top, so the cursor joins it again each time something new covers the page.
   * False when the browser can't do that: the native cursor then stays visible instead.
   */
  let covered: Element | null = null;
  const raise = () => {
    const top = document.querySelector("dialog[open]");
    if (top && top !== covered) {
      if (!cursor.showPopover) {
        goNative();
        return false;
      }
      if (cursor.matches(":popover-open")) cursor.hidePopover();
      cursor.showPopover();
    }
    covered = top;
    return true;
  };

  const onMove = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY };
    // Over the piece in the viewer: a video's own controls always show the native cursor, so it is the only one there.
    if (e.target instanceof Element && e.target.closest("[data-native-cursor]")) return goNative();
    if (!raise()) return;
    cursor.setAttribute("data-on", "");
    html.classList.add("agent-cursor"); // the custom cursor is on screen from here, so the native one can go
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

    const el = e.target instanceof Element ? e.target.closest("[data-agent]") : null;
    const moved = !rest || Math.hypot(e.clientX - rest.x, e.clientY - rest.y) > HOLD_PX;
    if (el === target && !moved) return;
    if (el !== target) hush();
    target = el;
    rest = pointer;
    window.clearTimeout(hold);
    if (el && !speaking) hold = window.setTimeout(() => say(el), HOLD_MS);
  };

  const onLeave = (e: PointerEvent) => {
    if (e.relatedTarget) return; // still inside the document
    pointer = rest = target = null;
    window.clearTimeout(hold);
    cursor.removeAttribute("data-on");
    cursor.removeAttribute("data-down");
    hush();
  };

  const onDown = () => cursor.setAttribute("data-down", "");
  const onUp = () => cursor.removeAttribute("data-down");

  const onClick = (e: MouseEvent) => {
    // detail 0: a key press on a button or link, which has no place on screen. An open dialog covers the orb.
    if (e.detail === 0 || (e.target instanceof Element && e.target.closest("dialog"))) return;
    const from = { x: X.at + size / 2, y: Y.at + size / 2 };
    // A click on the orb itself would pop under the ball, out of sight: those hearts land above its head instead,
    // kept low enough that the fan above the first one stays on screen.
    const onOrb = Math.hypot(e.clientX - from.x, e.clientY - from.y) < size / 2;
    const to = onOrb ? { x: from.x, y: Math.max(EDGE + 28, Y.at - size * 0.35) } : { x: e.clientX, y: e.clientY };
    hearts.throw(from, to);
    if (still) return;
    puffV += 2.2;
    const dist = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    X.v -= ((to.x - from.x) / dist) * 70; // a light recoil
    Y.v -= ((to.y - from.y) / dist) * 70;
  };

  // Lift the cursor as soon as a dialog opens, before the pointer moves again.
  const onToggle = (e: Event) => {
    if (e.target instanceof HTMLDialogElement) raise();
  };

  const onResize = () => {
    ax.jump(inX(X.at));
    ay.jump(inY(Y.at));
    glass?.resize(size); // the window may have moved to a screen with another pixel ratio
  };

  gsap.ticker.add(frame);
  orb.setAttribute("data-on", "");
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerout", onLeave);
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("click", onClick, true);
  document.addEventListener("toggle", onToggle, true);

  return () => {
    gsap.ticker.remove(frame);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerout", onLeave);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    window.removeEventListener("click", onClick, true);
    document.removeEventListener("toggle", onToggle, true);
    window.clearTimeout(hold);
    hearts.clear();
    glass?.dispose();
    html.classList.remove("agent-cursor");
  };
}
