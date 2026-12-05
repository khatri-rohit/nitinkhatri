/*
 * Theme round 2: design-system loader. Runs in <head>, before first paint.
 *   ?sys=<id> picks a system (remembered when this is the top window), else the last choice, else the recommendation.
 * Sets <html data-sys>, loads only that system's fonts, and adds a small prototype switcher.
 * A system is the whole rule set (frame anatomy, type scale, density, links, accent, motion), not a palette.
 */
(() => {
  const G = "https://fonts.googleapis.com/css2?";
  const F = "https://api.fontshare.com/v2/css?";
  const SYSTEMS = {
    poster: { name: "Poster", ink: "Y", bar: "#f3f3ef",
      fonts: [F + "f[]=tanker@400&display=swap", G + "family=Familjen+Grotesk:wght@400;500;600;700&display=swap"] },
    spec: { name: "Spec sheet", ink: "C", bar: "#fafaf8",
      fonts: [F + "f[]=switzer@400,500,600,700&display=swap"] },
    sequence: { name: "Sequence", ink: "M", bar: "#e8e8e4",
      fonts: [G + "family=Anybody:wdth,wght@100..150,500..900&family=Hanken+Grotesk:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap"] },
  };
  const DEFAULT = "sequence"; // the recommendation (see systems.html)
  const KEY = "nk-sys";
  const top = window.top === window;
  const asked = new URLSearchParams(location.search).get("sys");
  let id = SYSTEMS[asked] ? asked : null;
  if (!id && top) { try { id = localStorage.getItem(KEY); } catch {} }
  if (!SYSTEMS[id]) id = DEFAULT;
  if (asked && SYSTEMS[asked] && top) { try { localStorage.setItem(KEY, asked); } catch {} }

  const root = document.documentElement;
  root.dataset.sys = id;
  const head = document.head;
  ["https://fonts.googleapis.com", "https://fonts.gstatic.com", "https://api.fontshare.com", "https://cdn.fontshare.com"].forEach((h) => {
    const l = document.createElement("link"); l.rel = "preconnect"; l.href = h; l.crossOrigin = ""; head.appendChild(l);
  });
  SYSTEMS[id].fonts.forEach((href) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; head.appendChild(l); });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = SYSTEMS[id].bar;
  window.NKS = { id, SYSTEMS };

  // Prototype-only switcher: reloads the same page with ?sys=, keeping its own params (?kind=, ?d=).
  if (!top) return;
  addEventListener("DOMContentLoaded", () => {
    const box = document.createElement("div");
    box.className = "sys-switch";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Prototype design system");
    const pages = [["sys-home.html", "Home"], ["sys-about.html", "About"], ["sys-work.html", "Work"]];
    const here = location.pathname.split("/").pop();
    box.innerHTML = `<span>System</span>` + Object.entries(SYSTEMS).map(([k, s]) =>
      `<button type="button" data-s="${k}" aria-pressed="${k === id}">${s.name}</button>`).join("") +
      `<i></i>` + pages.map(([h, l]) => `<a href="${h}?sys=${id}"${h === here ? ' aria-current="page"' : ""}>${l}</a>`).join("") +
      `<i></i><a href="systems.html">Compare</a>`;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || b.dataset.s === id) return;
      const q = new URLSearchParams(location.search); q.set("sys", b.dataset.s);
      location.search = q.toString();
    });
    document.body.appendChild(box);
  });
})();
