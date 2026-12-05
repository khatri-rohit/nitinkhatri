/*
 * Shared placeholder content for the three homepage prototypes.
 * Throwaway: projects are plausible stand-ins drawn from the CV, and every visual is
 * generated "plate art" until real work arrives. Nothing here ships.
 */
window.NK = (() => {
  const EMAIL = "nitinkhatri312@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/nitin-visualdesigner";

  const DISCIPLINES = ["Print", "Branding", "Campaign", "Video", "Motion", "3D & CGI", "Exhibition", "UI/UX", "Concept"];

  /** The nine disciplines from the current site, each owning the archive formats (categories) under it. */
  const DISC = [
    { n: "01", short: "Print", name: "Graphic design & print", desc: "Posters, brochures, social posts and decks.", cats: ["flyer", "social"] },
    { n: "02", short: "Branding", name: "Branding", desc: "Logos, identity systems, brand kits and applications.", cats: ["branding"] },
    { n: "03", short: "Campaign", name: "Campaign & Meta ads", desc: "Static and video ads, plus every format variation.", cats: ["ads"] },
    { n: "04", short: "Video", name: "Video editing", desc: "Corporate films, documentaries, montages and trailers.", cats: ["edit", "montage", "trailer"] },
    { n: "05", short: "Motion", name: "Motion graphics", desc: "Explainers, UI motion, titles and animated invites.", cats: ["motion", "invitation"] },
    { n: "06", short: "3D & CGI", name: "3D animation & CGI", desc: "Product films, CGI ads and production breakdowns.", cats: ["cgi"] },
    { n: "07", short: "Exhibition", name: "Exhibition design", desc: "Booths, layouts, fascia, signage and wall graphics.", cats: ["expo"] },
    { n: "08", short: "UI/UX", name: "UI/UX & web", desc: "Interfaces, layouts, prototypes and interactions.", cats: ["web"] },
    { n: "09", short: "Concept", name: "Concept & visualization", desc: "Sketches, storyboards and style frames.", cats: ["concept"] },
  ];

  /** Archive formats: the current gallery's eleven categories plus Exhibition and Concept. n = placeholder piece count. */
  const CATS = [
    { slug: "flyer", name: "Flyers", art: "print", ratio: "4 / 5", n: 8 },
    { slug: "social", name: "Social media", art: "social", ratio: "1 / 1", n: 9 },
    { slug: "branding", name: "Branding & printing", art: "brand", ratio: "4 / 3", n: 6 },
    { slug: "ads", name: "Ads campaign design", art: "ads", ratio: "4 / 5", n: 8 },
    { slug: "edit", name: "Video edits", art: "film", ratio: "16 / 9", n: 4, video: true },
    { slug: "montage", name: "Montage", art: "film", ratio: "16 / 9", n: 4, video: true },
    { slug: "trailer", name: "Trailer videos", art: "film", ratio: "16 / 9", n: 4, video: true },
    { slug: "motion", name: "Motion graphic videos", art: "motion", ratio: "16 / 9", n: 6, video: true },
    { slug: "invitation", name: "Invitation videos", art: "invite", ratio: "9 / 16", n: 5, video: true },
    { slug: "cgi", name: "CGI & VFX", art: "cgi", ratio: "16 / 9", n: 4, video: true },
    { slug: "expo", name: "Exhibition", art: "expo", ratio: "16 / 10", n: 4 },
    { slug: "web", name: "Website UI/UX", art: "web", ratio: "16 / 10", n: 4 },
    { slug: "concept", name: "Concept & storyboards", art: "concept", ratio: "4 / 3", n: 6 },
  ];

  const PALETTES = [
    ["#17262a", "#f2efe6", "#e85a1e"], ["#f6c21c", "#0b3a7a", "#fff8e0"], ["#5c0632", "#f2e6d0", "#c9a45c"],
    ["#0f1c22", "#e85a1e", "#f2efe6"], ["#d4202c", "#111111", "#ffffff"], ["#1d2a1f", "#9fd36b", "#eef3e4"],
    ["#e9e4d6", "#17262a", "#e85a1e"], ["#0a0a0a", "#7cf0c8", "#f5f5f5"],
  ];

  const ROLES = [
    { company: "FYNXT", years: "2025 — now", title: "Design Marketing Specialist" },
    { company: "Alone FX", years: "2022 — now", title: "Founder & lead creative" },
    { company: "Togwe", years: "2023 — 2025", title: "Senior Graphic Designer & Motion Artist" },
    { company: "Satguru Travel", years: "2022 — 2023", title: "Graphic Designer" },
    { company: "Credo Planters", years: "2022", title: "Video Production Manager" },
  ];

  const PROJECTS = [
    { slug: "fynxt-explainers", title: "Product explainers", client: "FYNXT", year: "2025", d: ["Motion"], art: "motion", c: ["#0f1c22", "#e85a1e", "#f2efe6"] },
    { slug: "csk-matchday", title: "Match-day social", client: "Chennai Super Kings", year: "2024", d: ["Campaign", "Print"], art: "social", c: ["#f6c21c", "#0b3a7a", "#fff8e0"] },
    { slug: "fynxt-expo", title: "Expo booth & floor graphics", client: "FYNXT", year: "2025", d: ["Exhibition"], art: "expo", c: ["#e9e4d6", "#17262a", "#e85a1e"] },
    { slug: "credo-film", title: "3D product film", client: "Credo Planters", year: "2022", d: ["3D & CGI", "Video"], art: "cgi", c: ["#1d2a1f", "#9fd36b", "#eef3e4"] },
    { slug: "vision11-launch", title: "App launch campaign", client: "Vision11", year: "2024", d: ["Campaign", "Motion"], art: "ads", c: ["#d4202c", "#111111", "#ffffff"] },
    { slug: "qatar-brochures", title: "Holiday brochures", client: "Qatar Airways × Satguru", year: "2023", d: ["Print"], art: "print", c: ["#5c0632", "#f2e6d0", "#c9a45c"] },
    { slug: "alonefx-identity", title: "Studio identity", client: "Alone FX", year: "2022", d: ["Branding"], art: "brand", c: ["#17262a", "#f2efe6", "#e85a1e"] },
    { slug: "gamebol-trailer", title: "Launch trailer", client: "Gamebol", year: "2024", d: ["Video", "Motion"], art: "film", c: ["#0a0a0a", "#7cf0c8", "#f5f5f5"] },
  ];

  const CLIENTS = [
    "FYNXT", "Chennai Super Kings", "Qatar Airways", "Turkish Airlines", "Ethiopian Airways", "Vision11",
    "Soccer School Qatar", "Gamebol", "FUNN88", "Bravia Hotel Group", "Germen TMT", "Sachi Stell", "Hypace Studio",
    "Bhikkilal's",
  ];

  /** Placeholder archive pieces for one category, cycling clients and palettes. */
  function pieces(cat) {
    const ci = CATS.indexOf(cat);
    return Array.from({ length: cat.n }, (_, i) => ({
      title: `${cat.name.replace(/s$/, "")} ${String(i + 1).padStart(2, "0")}`,
      client: CLIENTS[(ci * 3 + i) % CLIENTS.length],
      year: String(2022 + ((ci + i) % 5)),
      art: cat.art,
      c: PALETTES[(ci + i) % PALETTES.length],
    }));
  }

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /** Generated poster-like artwork per discipline. Returns an HTML string that fills its parent. */
  function art(p) {
    const [bg, fg, ac] = p.c;
    const v = `--bg:${bg};--fg:${fg};--ac:${ac}`;
    const inner = {
      motion: `<div class="a-orbit"><i></i><i></i><i></i></div><b class="a-big">01:24</b><span class="a-cap">Explainer / UI motion</span>`,
      social: `<div class="a-grid">${Array.from({ length: 9 }, (_, i) => `<i class="${i % 4 === 0 ? "x" : ""}">${i === 4 ? "WHISTLE<br>PODU" : ""}</i>`).join("")}</div>`,
      expo: `<div class="a-booth"><i class="w1"></i><i class="w2"></i><i class="fl"></i><b>FYNXT</b></div><span class="a-cap">Booth 3×6m</span>`,
      cgi: `<div class="a-sphere"></div><div class="a-floor"></div><span class="a-cap">Render 0042</span>`,
      ads: `<b class="a-shout">PLAY<br>BIG.</b><i class="a-slash"></i><span class="a-cap">4:5 · 1:1 · 9:16</span>`,
      print: `<div class="a-poster"><img src="/assets/desk-closeup.webp" alt=""><b>Doha<br>in 4 days</b></div>`,
      brand: `<b class="a-mono">AFX</b><span class="a-cap">Mark / grid / type</span>`,
      web: `<div class="a-web"><i class="bar"></i><b>Trade<br>smarter.</b><i class="btn"></i><i class="card c1"></i><i class="card c2"></i></div>`,
      invite: `<div class="a-invite"><i></i><b>Save<br>the date</b><span>12 · 02</span></div>`,
      concept: `<div class="a-board">${Array.from({ length: 6 }, (_, i) => `<i><s style="--r:${(i * 37) % 60 - 30}deg"></s></i>`).join("")}</div><span class="a-cap">Storyboard</span>`,
      film: `<div class="a-letter"><img src="/assets/window-vertical.webp" alt=""></div><b class="a-tc">00:00:42:12</b>`,
    }[p.art];
    return `<div class="art art--${p.art}" style="${v}" aria-hidden="true">${inner}<span class="art__ph">placeholder</span></div>`;
  }

  return { EMAIL, LINKEDIN, DISCIPLINES, DISC, CATS, ROLES, PROJECTS, CLIENTS, pieces, art, esc };
})();
