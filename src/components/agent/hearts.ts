type Point = { x: number; y: number };

const STEPS = 18;
const POP_MS = 720;
/** Fast clicking stays light: past this many, new clicks throw no heart until some have faded. */
const MAX_ALIVE = 48;
/** Where each heart of a throw lands, as [x, y] from the click: the first on it, the rest fanning out above. */
const FAN = [
  [0, 0],
  [-26, -18],
  [26, -24],
] as const;
const PAIR = [
  [0, 0],
  [8, -28],
] as const;
/** Milliseconds between one heart of a throw and the next. */
const TRAIL_MS = 110;

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
const place = (x: number, y: number, turn: number, scale: number) =>
  `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${turn.toFixed(1)}deg) scale(${scale.toFixed(3)})`;

/**
 * Hearts the orb throws. Two or three leave the orb together. Each arcs to its place at the click, pops
 * there and drifts up as it fades; the first bursts into three tiny ones. Runs on the Web Animations API,
 * off the main thread, so a click that also opens a page stays smooth.
 */
export function createHearts(layer: HTMLElement, still: boolean) {
  const mould = layer.querySelector("svg");
  const alive = new Set<SVGElement>();

  const run = (frames: Keyframe[], options: KeyframeAnimationOptions) => {
    if (!mould || alive.size >= MAX_ALIVE) return;
    const heart = mould.cloneNode(true) as SVGElement;
    alive.add(heart);
    layer.append(heart);
    const done = () => {
      alive.delete(heart);
      heart.remove();
    };
    heart.animate(frames, options).finished.then(done, done);
  };

  /** One heart's flight: it leaves the orb small, arcs to its place, pops there and drifts up as it fades. */
  const fly = (from: Point, to: Point, delay: number, burst: boolean) => {
    const dx = to.x - from.x;
    const dist = Math.hypot(dx, to.y - from.y);
    const flight = Math.min(Math.max(380 + dist * 0.42, 420), 900);
    const total = flight + POP_MS;
    const lift = Math.min(60 + dist * 0.22, 200);
    const lean = Math.max(-1, Math.min(1, dx / 300)) * 22;
    const mid = { x: from.x + dx / 2, y: Math.min(from.y, to.y) - lift };

    const frames: Keyframe[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const t = easeInOut(i / STEPS);
      const a = (1 - t) ** 2;
      const b = 2 * (1 - t) * t;
      const c = t * t;
      frames.push({
        offset: ((i / STEPS) * flight) / total,
        opacity: Math.min(1, i / 3),
        transform: place(a * from.x + b * mid.x + c * to.x, a * from.y + b * mid.y + c * to.y, lean * Math.sin(Math.PI * t), 0.3 + 0.6 * t),
      });
    }
    const pop = (ms: number) => (flight + ms) / total;
    frames.push(
      { offset: pop(110), opacity: 1, transform: place(to.x, to.y - 3, 0, 1.45), easing: "ease-in-out" },
      { offset: pop(260), opacity: 1, transform: place(to.x, to.y - 9, 0, 1), easing: "ease-in" },
      { offset: 1, opacity: 0, transform: place(to.x, to.y - 44, -lean / 3, 0.85) },
    );
    run(frames, { duration: total, delay });

    if (!burst) return;
    for (const turn of [-150, -90, -30]) {
      const angle = ((turn + (Math.random() - 0.5) * 30) * Math.PI) / 180;
      const reach = 28 + Math.random() * 14;
      run(
        [
          { opacity: 0, transform: place(to.x, to.y, 0, 0.1) },
          { opacity: 1, offset: 0.25, transform: place(to.x + Math.cos(angle) * reach * 0.6, to.y + Math.sin(angle) * reach * 0.6, turn / 9 + 10, 0.42) },
          { opacity: 0, transform: place(to.x + Math.cos(angle) * reach, to.y + Math.sin(angle) * reach, turn / 9 + 10, 0.25) },
        ],
        { duration: 560, delay: delay + flight + 40, easing: "ease-out" },
      );
    }
  };

  return {
    throw(from: Point, to: Point) {
      // Two or three, each a beat after the last, so they arrive as a small pattern rather than a pile.
      const spots = Math.random() < 0.5 ? PAIR : FAN;
      spots.forEach(([dx, dy], i) => {
        const at = { x: to.x + dx, y: to.y + dy };
        const delay = i * TRAIL_MS;
        if (still) {
          const rest = place(at.x, at.y - 16, 0, 1);
          run([{ transform: rest, opacity: 0 }, { transform: rest, opacity: 1, offset: 0.2 }, { transform: rest, opacity: 0 }], { duration: 900, delay });
          return;
        }
        fly(from, at, delay, i === 0);
      });
    },
    clear() {
      alive.forEach((heart) => heart.remove());
      alive.clear();
    },
  };
}
