/*
 * Prototype D: theme loader. Runs in <head>, before first paint.
 *   ?theme=<id> picks a theme (and remembers it, when this is the top window);
 *   otherwise the last choice from localStorage; otherwise "persimmon".
 * It sets <html data-theme>, loads only that theme's fonts and the browser bar colour,
 * then adds a small theme switcher (prototype only).
 */
(() => {
  const G = "https://fonts.googleapis.com/css2?";
  const F = "https://api.fontshare.com/v2/css?";
  const THEMES = {
    persimmon: { name: "Persimmon", note: "current", bar: "#f2efe6",
      fonts: [G + "family=Archivo:wdth,wght@62..125,400..900&family=Inter+Tight:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"] },
    proof: { name: "Proof", bar: "#f4f3ef",
      fonts: [G + "family=League+Gothic:wdth@75..100&display=swap", F + "f[]=cabinet-grotesk@500,700,800,900&f[]=general-sans@400,500,600&display=swap"] },
    twoink: { name: "Two-Ink", bar: "#eae6dc",
      fonts: [G + "family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Instrument+Sans:wdth,wght@75..100,400..700&family=Space+Mono:wght@400;700&display=swap"] },
    edit: { name: "Edit Suite", bar: "#121413",
      fonts: [G + "family=Big+Shoulders+Display:wght@700;800;900&family=IBM+Plex+Mono:wght@400;500&display=swap", F + "f[]=satoshi@400,500,700,900&display=swap"] },
  };
  const KEY = "nk-theme";
  const top = window.top === window;
  const asked = new URLSearchParams(location.search).get("theme");
  let id = THEMES[asked] ? asked : null;
  if (!id) { try { id = localStorage.getItem(KEY); } catch {} }
  if (!THEMES[id]) id = "persimmon";
  if (asked && THEMES[asked] && top) { try { localStorage.setItem(KEY, asked); } catch {} }

  const root = document.documentElement;
  root.dataset.theme = id;
  const head = document.head;
  ["https://fonts.googleapis.com", "https://fonts.gstatic.com", "https://api.fontshare.com", "https://cdn.fontshare.com"].forEach((h) => {
    const l = document.createElement("link"); l.rel = "preconnect"; l.href = h; l.crossOrigin = ""; head.appendChild(l);
  });
  THEMES[id].fonts.forEach((href) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; head.appendChild(l); });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = THEMES[id].bar;

  window.NKT = { id, THEMES };

  // Switcher: reloads the same page with ?theme=, keeping the page's own params (?kind=, ?d=).
  if (!top) return;
  addEventListener("DOMContentLoaded", () => {
    const box = document.createElement("div");
    box.className = "theme-switch";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Prototype theme");
    box.innerHTML = `<span>Theme</span>` + Object.entries(THEMES).map(([k, t]) =>
      `<button type="button" data-t="${k}" aria-pressed="${k === id}">${t.name}</button>`).join("") + `<a href="themes.html">Compare</a>`;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || b.dataset.t === id) return;
      const q = new URLSearchParams(location.search); q.set("theme", b.dataset.t);
      location.search = q.toString();
    });
    document.body.appendChild(box);
  });
})();
