import { AGENT_LINES } from "@/content/agent";

/** Hold the pointer this still, for this long, on a `data-agent` element and the orb answers. */
const HOLD_PX = 6;
const HOLD_MS = 600;
const SAY_MS = 4000;
const TRAVEL_MS = 650;
const EDGE = 8;

type Point = { x: number; y: number };

const between = (a: number, b: number) => a + Math.random() * (b - a);
const cancel = (...ids: number[]) => ids.forEach((id) => window.clearTimeout(id));

/** The last line said per key, so the orb never repeats itself back to back. */
const said = new Map<string, string>();

function lineFor(key: string): string {
  const fresh = (AGENT_LINES[key] ?? []).filter((line) => line !== said.get(key));
  const line = fresh[Math.floor(Math.random() * fresh.length)] ?? "";
  said.set(key, line);
  return line;
}

/**
 * Wires the orb and the cursor to the pointer. The orb never follows it: when the pointer is held on
 * an element with `data-agent`, the orb travels there and says one line; otherwise it roams the edges
 * of the viewport. `still` (reduced motion) keeps it where it starts, with no bob, blink or roaming.
 */
export function startAgent(orb: HTMLElement, cursor: HTMLElement, still: boolean): () => void {
  const size = orb.offsetWidth;
  const look = size * 0.09;
  const html = document.documentElement;
  const bubble = orb.querySelector<HTMLElement>("[data-bubble]");
  const ball = orb.querySelector<HTMLElement>("[data-ball]");

  let pos: Point = { x: 0, y: 0 };
  let pointer: Point | null = null;
  let rest: Point | null = null;
  let target: Element | null = null;
  let speaking = false;
  let hold = 0;
  let silence = 0;
  let roam = 0;
  let blink = 0;
  let squash = 0;

  const inside = (p: Point): Point => ({
    x: Math.min(Math.max(p.x, EDGE), window.innerWidth - size - EDGE),
    y: Math.min(Math.max(p.y, EDGE), window.innerHeight - size - EDGE),
  });

  const travel = (p: Point) => {
    pos = inside(p);
    orb.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    if (still) return;
    window.clearTimeout(squash);
    ball?.removeAttribute("data-travel");
    void ball?.offsetWidth; // read the layout so the squash animation starts again
    ball?.setAttribute("data-travel", "");
    squash = window.setTimeout(() => ball?.removeAttribute("data-travel"), TRAVEL_MS);
  };

  const scheduleRoam = () => {
    window.clearTimeout(roam);
    if (still) return;
    roam = window.setTimeout(() => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const x = w * 0.12;
      const y = h * 0.12;
      const midX = (w - size) / 2;
      const midY = (h - size) / 2;
      const edges: Point[] = [
        { x, y },
        { x: w - x - size, y },
        { x, y: h - y - size },
        { x: w - x - size, y: h - y - size },
        { x: midX, y },
        { x, y: midY },
        { x: w - x - size, y: midY },
        { x: midX, y: h - y - size },
      ];
      const from = pointer ?? pos;
      const far = edges.filter(
        (a) =>
          Math.hypot(a.x - from.x, a.y - from.y) > size * 2 && Math.hypot(a.x - pos.x, a.y - pos.y) > size,
      );
      const next = far[Math.floor(Math.random() * far.length)];
      if (next && !speaking) travel(next);
      scheduleRoam();
    }, between(6000, 10000));
  };

  const scheduleBlink = () => {
    window.clearTimeout(blink);
    if (still) return;
    blink = window.setTimeout(() => {
      orb.setAttribute("data-blink", "");
      window.setTimeout(() => orb.removeAttribute("data-blink"), 140);
      scheduleBlink();
    }, between(2500, 4000));
  };

  const hush = () => {
    speaking = false;
    orb.removeAttribute("data-say");
    window.clearTimeout(silence);
    scheduleRoam();
  };

  const say = (el: Element) => {
    const key = el.getAttribute("data-agent");
    const line = key ? lineFor(key) : "";
    if (!line || !bubble) return;
    const at = pointer ?? pos;
    travel({ x: at.x - size * 0.2, y: at.y - size * 0.8 }); // settles just above and right of the pointer
    bubble.textContent = line;
    const room = bubble.offsetWidth + size * 0.12;
    const right = window.innerWidth - (pos.x + size);
    orb.toggleAttribute("data-left", right < room && pos.x > right);
    orb.removeAttribute("data-beat");
    void orb.offsetWidth; // read the layout so the heart animation starts again
    orb.setAttribute("data-beat", "");
    orb.setAttribute("data-say", "");
    speaking = true;
    cancel(roam, silence);
    silence = window.setTimeout(hush, SAY_MS);
  };

  const onMove = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY };
    cursor.setAttribute("data-on", "");
    html.classList.add("agent-cursor"); // the custom cursor is on screen from here, so the native one can go
    cursor.style.transform = `translate3d(${e.clientX - 2}px, ${e.clientY - 1}px, 0)`;
    const dx = e.clientX - (pos.x + size / 2);
    const dy = e.clientY - (pos.y + size / 2);
    const dist = Math.hypot(dx, dy) || 1;
    orb.style.setProperty("--look-x", `${((dx / dist) * look).toFixed(1)}px`);
    orb.style.setProperty("--look-y", `${((dy / dist) * look).toFixed(1)}px`);

    const el = e.target instanceof Element ? e.target.closest("[data-agent]") : null;
    const moved = !rest || Math.hypot(e.clientX - rest.x, e.clientY - rest.y) > HOLD_PX;
    if (el === target && !moved) return;
    target = el;
    rest = pointer;
    window.clearTimeout(hold);
    if (el) hold = window.setTimeout(() => say(el), HOLD_MS);
    else if (speaking) hush();
  };

  const onLeave = (e: PointerEvent) => {
    if (e.relatedTarget) return; // still inside the document
    pointer = null;
    rest = null;
    target = null;
    window.clearTimeout(hold);
    cursor.removeAttribute("data-on");
    cursor.removeAttribute("data-down");
    orb.style.setProperty("--look-y", "0px");
    if (speaking) hush();
  };

  const onDown = () => cursor.setAttribute("data-down", "");
  const onUp = () => cursor.removeAttribute("data-down");

  // A modal dialog sits in the top layer, above the cursor: hand the pointer back to the browser while it is open.
  const onToggle = (e: Event) => {
    const dlg = e.target;
    if (!(dlg instanceof HTMLDialogElement)) return;
    const on = !dlg.open && pointer !== null;
    html.classList.toggle("agent-cursor", on);
    cursor.toggleAttribute("data-on", on);
  };

  const onResize = () => {
    pos = inside(pos);
    orb.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
  };

  const onVisibility = () => {
    if (document.hidden) cancel(roam, blink);
    else {
      scheduleRoam();
      scheduleBlink();
    }
  };

  travel({ x: window.innerWidth * 0.74, y: window.innerHeight * 0.7 });
  orb.setAttribute("data-on", "");
  scheduleRoam();
  scheduleBlink();
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerout", onLeave);
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  document.addEventListener("toggle", onToggle, true);
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerout", onLeave);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("toggle", onToggle, true);
    document.removeEventListener("visibilitychange", onVisibility);
    cancel(hold, silence, roam, blink, squash);
    html.classList.remove("agent-cursor");
  };
}
