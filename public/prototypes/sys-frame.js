/*
 * Theme round 2 · chrome shared by sys-home, sys-about and sys-work (same API as d.js: window.NKD).
 *   NKD.init({ page }) renders every sheet's slug from its data, mounts the closing contact sheet,
 *   marks the current nav link, then starts smooth scroll + the locked stacked-sheet mechanic.
 *   Under the Sequence system it also adds the docked timeline and the title-card entrances.
 */
window.NKD = (() => {
  const { EMAIL, LINKEDIN, esc } = NK;
  const SYS = document.documentElement.dataset.sys;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Slug: what the frame says about itself, rendered per system from data-name / data-facts ---------- */
  function slugs() {
    const all = [...document.querySelectorAll("[data-sheet]")];
    all.forEach((s, i) => {
      const el = s.querySelector(".f-slug");
      if (!el) return;
      const name = s.dataset.name || "";
      const facts = (s.dataset.facts || "").split("|").filter(Boolean);
      const n = pad(i + 1), of = pad(all.length);
      if (SYS === "poster") { el.innerHTML = ""; return; }
      if (SYS === "spec") {
        // four cells on the 12-column grid: section · fact · fact · position
        el.innerHTML = `<div class="slug t-data"><span><b>${n}</b> ${esc(name)}</span><span>${esc(facts[0] || "")}</span><span>${esc(facts[1] || "")}</span><span>${n} of ${of}</span></div>`;
        return;
      }
      // sequence: one-line slate
      el.innerHTML = `<div class="slug"><span class="t-data slug__n">${n}</span><span class="t-small slug__name">${esc(name)}</span>${facts.map((f) => `<span class="t-data grey">${esc(f)}</span>`).join("")}</div>`;
    });
  }

  /* ---------- Contact: the same closing sheet on every page ---------- */
  function contact(page) {
    const el = document.querySelector("[data-contact]");
    if (!el) return;
    el.dataset.name = "Contact";
    el.dataset.facts = "India · working worldwide";
    const other = page === "about" ? `<a class="go" href="sys-work.html">All work →</a>` : `<a class="go" href="sys-about.html">About Nitin →</a>`;
    el.innerHTML = `
      <div class="sheet__body f" data-sheet-body>
        <div class="f-slug"></div>
        <header class="f-head"><h2 class="f-title t-display" id="c-h">Let’s make the next <em>one.</em></h2></header>
        <div class="f-body contact">
          <div class="mailrow">
            <a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>
            <button class="act" type="button" data-copy>Copy email</button>
            <a class="go" href="${LINKEDIN}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <span aria-live="polite" class="t-small" data-copied></span>
          </div>
          <div class="contact__plate"><img src="/assets/desk-closeup.webp" alt="" width="1600" height="1000"></div>
        </div>
        <footer class="f-foot t-small"><span>Nitin Khatri · India</span>${other}<span>© 2026</span></footer>
      </div>
      <div class="sheet-shade" aria-hidden="true"></div>`;
    el.setAttribute("aria-labelledby", "c-h");
    const out = el.querySelector("[data-copied]");
    el.querySelector("[data-copy]").onclick = async () => {
      try { await navigator.clipboard.writeText(EMAIL); out.textContent = "Email copied"; } catch { out.textContent = EMAIL; }
    };
  }

  function nav(page) {
    const href = { work: "sys-work.html", about: "sys-about.html" }[page];
    document.querySelectorAll(".hdr nav a").forEach((a) => {
      if (href && a.getAttribute("href").startsWith(href)) a.setAttribute("aria-current", "page");
    });
    // keep the chosen system when moving between pages
    document.querySelectorAll('a[href^="sys-"]').forEach((a) => {
      const [path, hash = ""] = a.getAttribute("href").split("#");
      if (path.includes("sys=")) return;
      a.setAttribute("href", `${path}${path.includes("?") ? "&" : "?"}sys=${SYS}${hash ? "#" + hash : ""}`);
    });
  }

  let lenis = null;

  // Where an element sits in the document. A pinned sheet is position:fixed, so measure from its pin-spacer.
  function docY(el) {
    let y = 0, n = el;
    while (n && !n.matches("[data-sheet]")) { y += n.offsetTop; n = n.offsetParent; }
    if (!n || !n.parentElement) return el.getBoundingClientRect().top + scrollY - 72;
    const box = n.parentElement.classList.contains("pin-spacer") ? n.parentElement : n;
    return box.getBoundingClientRect().top + scrollY + y - (el === n ? 0 : 72);
  }

  function sheets() {
    if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute("href") === "#") return;
      const el = document.querySelector(a.getAttribute("href"));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(docY(el), { duration: 1.4 });
    });
    build();
  }

  let mm = null;
  function build() {
    mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      const origin = () => gsap.utils.toArray("[data-sheet-body]").forEach((b) => {
        b.style.transformOrigin = `50% ${Math.max(0, b.offsetHeight - innerHeight)}px`;
      });
      origin();
      ScrollTrigger.addEventListener("refreshInit", origin);
      gsap.utils.toArray("[data-sheet]").forEach((sheet, i, arr) => {
        if (i === arr.length - 1) return;
        const range = { trigger: sheet, start: "bottom bottom", end: () => `+=${innerHeight}`, invalidateOnRefresh: true };
        ScrollTrigger.create({ ...range, pin: true, pinSpacing: false });
        gsap.to(sheet.querySelector("[data-sheet-body]"), { scale: 0.955, y: () => -0.02 * innerHeight, ease: "none", scrollTrigger: { ...range, scrub: true } });
        const shade = sheet.querySelector(".sheet-shade");
        if (shade) gsap.to(shade, { opacity: 0.22, ease: "none", scrollTrigger: { ...range, scrub: true } });
      });
      return () => ScrollTrigger.removeEventListener("refreshInit", origin);
    });
  }

  /* ---------- Arrival: Sequence's title cards enter with their shot; Poster's plate is printed as its sheet arrives ---------- */
  let io = null;
  function titleCards() {
    if (SYS === "spec" || reduceMotion || !("IntersectionObserver" in window)) return;
    io?.disconnect();
    io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.35 });
    document.querySelectorAll("[data-sheet] .f-head").forEach((h, i) => {
      if (i === 0) { h.classList.add("is-in"); return; }
      h.classList.add("card-in"); io.observe(h);
    });
  }

  /* ---------- Sequence: the docked timeline (every sheet is a clip, the playhead is where you are) ---------- */
  let tl = null, clips = [];
  function timeline() {
    if (SYS !== "sequence") return;
    if (!tl) {
      tl = document.createElement("nav");
      tl.className = "tl"; tl.setAttribute("aria-label", "Sheets on this page");
      tl.innerHTML = `<ol class="tl__clips"></ol><span class="tl__tc t-data" aria-hidden="true"></span><i class="tl__head" aria-hidden="true"></i>`;
      document.body.appendChild(tl);
      addEventListener("scroll", () => requestAnimationFrame(playhead), { passive: true });
      addEventListener("resize", () => { measure(); playhead(); });
      tl.addEventListener("click", (e) => {
        const a = e.target.closest("a[data-i]"); if (!a) return;
        e.preventDefault(); scrollTo(clips[+a.dataset.i].el);
      });
    }
    const list = tl.querySelector(".tl__clips");
    const all = [...document.querySelectorAll("[data-sheet]")];
    clips = all.map((el) => ({ el, name: el.dataset.name || "" }));
    list.innerHTML = clips.map((c, i) => `<li><a href="#" data-i="${i}" title="${esc(c.name)}"><span class="t-data">${pad(i + 1)}</span> <span class="tl__nm t-small">${esc(c.name)}</span></a></li>`).join("");
    measure(); playhead();
  }
  function measure() {
    if (!tl) return;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    clips.forEach((c, i) => { c.y = Math.min(max, Math.max(0, docY(c.el))); });
    clips.forEach((c, i) => { c.end = i < clips.length - 1 ? clips[i + 1].y : max; c.len = Math.max(1, c.end - c.y); });
    const items = tl.querySelectorAll(".tl__clips li");
    clips.forEach((c, i) => { items[i].style.flexGrow = Math.max(0.35, c.len / innerHeight).toFixed(3); });
    tl._max = max;
  }
  function playhead() {
    if (!tl || !clips.length) return;
    const y = scrollY, max = tl._max || 1;
    let cur = 0;
    clips.forEach((c, i) => { if (y >= c.y - 2) cur = i; });
    tl.querySelectorAll(".tl__clips a").forEach((a, i) => (i === cur ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));
    const li = tl.querySelectorAll(".tl__clips li")[cur];
    const c = clips[cur];
    const within = Math.min(1, Math.max(0, (y - c.y) / c.len));
    const box = tl.querySelector(".tl__clips").getBoundingClientRect();
    const r = li.getBoundingClientRect();
    tl.style.setProperty("--ph", `${(r.left - box.left) + r.width * within}px`);
    const s = Math.round((y / max) * 100);
    tl.querySelector(".tl__tc").textContent = `${pad(cur + 1)} / ${pad(clips.length)}`;
    tl.dataset.p = s;
  }

  function rebuild(render) {
    if (mm) mm.revert();
    render();
    slugs();
    if (mm) { build(); ScrollTrigger.refresh(); }
    titleCards();
    timeline();
  }

  function init({ page }) {
    contact(page);
    slugs();
    nav(page);
    sheets();
    titleCards();
    timeline();
    if (window.ScrollTrigger) ScrollTrigger.addEventListener("refresh", () => { measure(); playhead(); });
    addEventListener("load", () => { measure(); playhead(); });
  }

  const refresh = () => { window.ScrollTrigger && ScrollTrigger.refresh(); measure(); playhead(); };
  function scrollTo(el, immediate = false) {
    if (!lenis) return el.scrollIntoView({ behavior: immediate || reduceMotion ? "auto" : "smooth" });
    lenis.resize();
    lenis.scrollTo(docY(el), immediate ? { immediate: true, force: true } : { duration: 1.2 });
  }

  return { init, refresh, rebuild, scrollTo, reduceMotion, SYS };
})();
