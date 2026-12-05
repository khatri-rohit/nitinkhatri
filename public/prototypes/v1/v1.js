/*
 * Nitin Khatri · v1. Chrome shared by home (index.html), about.html and work.html.
 *   NKD.init({ page }) mounts the closing contact sheet into [data-contact], marks the current nav link,
 *   then starts Lenis smooth scroll and the stacked-sheet slide. Call it last, after the page has rendered.
 */
window.NKD = (() => {
  const { EMAIL, LINKEDIN } = NK;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PAGES = { home: "index.html", work: "work.html", about: "about.html" };

  function contact(page) {
    const el = document.querySelector("[data-contact]");
    if (!el) return;
    const other = page === "about" ? `<a href="work.html">All work →</a>` : `<a href="about.html">About Nitin →</a>`;
    el.innerHTML = `
      <div class="sheet__body" data-sheet-body>
        <div class="eyebrow"><span class="mono">Contact</span><span class="mono soft">India · working worldwide</span></div>
        <div class="contact__top">
          <h2 id="c-h">Let’s make the<br>next <span>one.</span></h2>
          <div class="mailrow">
            <a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>
            <button class="copy mono" type="button" data-copy>Copy email</button>
            <a class="ul" href="${LINKEDIN}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <span aria-live="polite" class="mono" data-copied style="color:var(--ac-text)"></span>
          </div>
        </div>
        <div class="contact__plate"><img src="../../assets/desk-closeup.webp" alt="" width="1600" height="1000"></div>
        <footer class="contact__foot mono"><span>Nitin Khatri · India</span><span>${other}</span><span>© 2026</span></footer>
      </div>`;
    el.setAttribute("aria-labelledby", "c-h");
    const out = el.querySelector("[data-copied]");
    el.querySelector("[data-copy]").onclick = async () => {
      try { await navigator.clipboard.writeText(EMAIL); out.textContent = "Email copied"; } catch { out.textContent = EMAIL; }
    };
  }

  function nav(page) {
    const href = PAGES[page];
    if (page === "home") return;
    document.querySelectorAll(".hdr nav a").forEach((a) => { if (a.getAttribute("href") === href) a.setAttribute("aria-current", "page"); });
  }

  let lenis = null;

  // Where an element sits in the document. A pinned sheet is position:fixed, so its own box lies;
  // measure from its GSAP pin-spacer (which keeps its place in the flow) instead.
  function docY(el) {
    let y = 0, n = el;
    while (n && !n.matches("[data-sheet]")) { y += n.offsetTop; n = n.offsetParent; }
    if (!n || !n.parentElement) return el.getBoundingClientRect().top + scrollY - 72;
    const box = n.parentElement.classList.contains("pin-spacer") ? n.parentElement : n;
    return box.getBoundingClientRect().top + scrollY + y - (el === n ? 0 : 72);
  }

  function sheets() {
    if (!window.gsap || !window.ScrollTrigger || !window.Lenis || reduceMotion) return;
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

  // Each sheet but the last pins at its bottom edge for one screen of scroll while the next slides over it.
  // Tall sheets ease back around the screen you can see, not their far-off top: the origin sits at the last viewport.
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
        // One trigger owns the pin and the ease-back. (Separate triggers on a pinned element get pushed
        // one pin-length later by ScrollTrigger, so the slide-back would happen after the sheet had gone.)
        const tl = gsap.timeline({ scrollTrigger: {
          trigger: sheet, start: "bottom bottom", end: () => `+=${innerHeight}`,
          pin: true, pinSpacing: false, scrub: 0.6, invalidateOnRefresh: true,
        } });
        tl.to(sheet.querySelector("[data-sheet-body]"), { scale: 0.955, y: () => -0.02 * innerHeight, ease: "none" }, 0);
        const shade = sheet.querySelector(".sheet-shade");
        if (shade) tl.to(shade, { opacity: 0.22, ease: "none" }, 0);
      });
      return () => ScrollTrigger.removeEventListener("refreshInit", origin);
    });
  }

  /** For pages that replace whole sheets (work's Stills/Motion switch): unpin, re-render, pin again. */
  function rebuild(render) {
    if (mm) mm.revert();
    render();
    if (mm) { build(); ScrollTrigger.refresh(); }
  }

  function init({ page }) {
    contact(page);
    nav(page);
    sheets();
    addEventListener("load", refresh); // images and fonts change sheet heights
  }

  /** For pages that re-render inside a sheet (filters, list/grid): heights changed, so re-measure pins. */
  function refresh() { if (window.ScrollTrigger) ScrollTrigger.refresh(); }
  function scrollTo(el, immediate = false) {
    if (!lenis) return el.scrollIntoView({ behavior: immediate || reduceMotion ? "auto" : "smooth" });
    lenis.resize();
    lenis.scrollTo(docY(el), immediate ? { immediate: true, force: true } : { duration: 1.2 });
  }

  return { init, refresh, rebuild, scrollTo, reduceMotion };
})();
