/*
 * Prototype D: chrome shared by home, work and about.
 *   NKD.init({ page }) mounts the closing contact sheet into [data-contact],
 *   marks the current nav link, then starts smooth scroll + stacked sheets.
 * Call it last, after the page has rendered its own sheets.
 */
window.NKD = (() => {
  const { EMAIL, LINKEDIN } = NK;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function contact(page) {
    const el = document.querySelector("[data-contact]");
    if (!el) return;
    el.innerHTML = `
      <div class="sheet__body" data-sheet-body>
        <div class="eyebrow"><span class="mono">Contact</span><span class="mono soft">India · working worldwide</span></div>
        <div class="contact__top">
          <h2 id="c-h">Let’s make the<br>next <span>one.</span></h2>
          <div class="mailrow">
            <a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>
            <button class="copy mono" type="button" data-copy>Copy email</button>
            <a class="ul" href="${LINKEDIN}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <span aria-live="polite" class="mono" data-copied style="color:var(--ac)"></span>
          </div>
        </div>
        <div class="contact__plate duo"><img src="/assets/desk-closeup.webp" alt=""></div>
        <footer class="contact__foot mono">
          <span>Nitin Khatri · India</span>
          <span>${page === "about" ? `<a href="d-work.html">All work →</a>` : `<a href="d-about.html">About Nitin →</a>`}</span>
          <span>© 2026</span>
        </footer>
      </div>`;
    el.setAttribute("aria-labelledby", "c-h");
    const out = el.querySelector("[data-copied]");
    el.querySelector("[data-copy]").onclick = async () => {
      try { await navigator.clipboard.writeText(EMAIL); out.textContent = "Email copied"; } catch { out.textContent = EMAIL; }
    };
  }

  function nav(page) {
    const href = { work: "d-work.html", about: "d-about.html" }[page];
    document.querySelectorAll(".hdr nav a").forEach((a) => {
      if (href && a.getAttribute("href") === href) a.setAttribute("aria-current", "page");
    });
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
    if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const el = document.querySelector(a.getAttribute("href"));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(docY(el), { duration: 1.4 });
    });
    build();
  }

  // Tall sheets (the work page's disciplines) ease back around the screen you can see,
  // not around their far-off top: the origin sits at the top of the last viewport.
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

  /**
   * For pages that replace whole sheets (the work page's Stills/Motion switch).
   * Unpins first, so the old sheets leave the DOM cleanly, then runs render() and pins again.
   */
  function rebuild(render) {
    if (mm) mm.revert();
    render();
    if (mm) { build(); ScrollTrigger.refresh(); }
  }

  function init({ page }) {
    contact(page);
    nav(page);
    sheets();
  }

  /** For pages that re-render a sheet (filters): sheet heights changed, so re-measure pins. */
  const refresh = () => window.ScrollTrigger && ScrollTrigger.refresh();
  function scrollTo(el, immediate = false) {
    if (!lenis) return el.scrollIntoView({ behavior: immediate || reduceMotion ? "auto" : "smooth" });
    lenis.resize();
    lenis.scrollTo(docY(el), immediate ? { immediate: true, force: true } : { duration: 1.2 });
  }

  return { init, refresh, rebuild, scrollTo, reduceMotion };
})();
