/**
 * Site content, ported from the locked v2 prototype (public/prototypes/v2/shared.js and the data
 * inline in index.html, about.html and work.html). Projects, pieces and plates are placeholders
 * drawn from the CV until the real work arrives (decision log § 8.3). Never invent facts here.
 */

export const EMAIL = "nitinkhatri312@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/nitin-visualdesigner";

/** The kinds of generated placeholder art (see components/plate/Plate.tsx). */
export type ArtKind =
  | "motion"
  | "social"
  | "expo"
  | "cgi"
  | "ads"
  | "print"
  | "brand"
  | "web"
  | "invite"
  | "concept"
  | "film";

/** Background, foreground, accent. */
export type Palette = readonly [string, string, string];

/** Short discipline names, in order: the Selected work filters. */
export const DISCIPLINES = [
  "Print",
  "Branding",
  "Campaign",
  "Video",
  "Motion",
  "3D & CGI",
  "Exhibition",
  "UI/UX",
  "Concept",
] as const;
export type DisciplineShort = (typeof DISCIPLINES)[number];

export type FormatSlug =
  | "flyer"
  | "social"
  | "branding"
  | "ads"
  | "edit"
  | "montage"
  | "trailer"
  | "motion"
  | "invitation"
  | "cgi"
  | "expo"
  | "web"
  | "concept";

export type Discipline = {
  /** Zero-padded ID, 01–09. */
  n: string;
  short: DisciplineShort;
  name: string;
  desc: string;
  cats: FormatSlug[];
};

/** The nine disciplines, each owning the archive formats filed under it. */
export const DISC: Discipline[] = [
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

export type Format = {
  slug: FormatSlug;
  name: string;
  art: ArtKind;
  /** CSS aspect-ratio, e.g. "4 / 5". */
  ratio: string;
  /** Placeholder piece count. */
  n: number;
  video?: boolean;
};

/** The thirteen archive formats. */
export const CATS: Format[] = [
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

export const PALETTES: Palette[] = [
  ["#17262a", "#f2efe6", "#e85a1e"],
  ["#f6c21c", "#0b3a7a", "#fff8e0"],
  ["#5c0632", "#f2e6d0", "#c9a45c"],
  ["#0f1c22", "#e85a1e", "#f2efe6"],
  ["#d4202c", "#111111", "#ffffff"],
  ["#1d2a1f", "#9fd36b", "#eef3e4"],
  ["#e9e4d6", "#17262a", "#e85a1e"],
  ["#0a0a0a", "#7cf0c8", "#f5f5f5"],
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  d: DisciplineShort[];
  art: ArtKind;
  c: Palette;
};

/** Selected work: the projects that will get case studies. */
export const PROJECTS: Project[] = [
  { slug: "fynxt-explainers", title: "Product explainers", client: "FYNXT", year: "2025", d: ["Motion"], art: "motion", c: ["#0f1c22", "#e85a1e", "#f2efe6"] },
  { slug: "csk-matchday", title: "Match-day social", client: "Chennai Super Kings", year: "2024", d: ["Campaign", "Print"], art: "social", c: ["#f6c21c", "#0b3a7a", "#fff8e0"] },
  { slug: "fynxt-expo", title: "Expo booth & floor graphics", client: "FYNXT", year: "2025", d: ["Exhibition"], art: "expo", c: ["#e9e4d6", "#17262a", "#e85a1e"] },
  { slug: "credo-film", title: "3D product film", client: "Credo Planters", year: "2022", d: ["3D & CGI", "Video"], art: "cgi", c: ["#1d2a1f", "#9fd36b", "#eef3e4"] },
  { slug: "vision11-launch", title: "App launch campaign", client: "Vision11", year: "2024", d: ["Campaign", "Motion"], art: "ads", c: ["#d4202c", "#111111", "#ffffff"] },
  { slug: "qatar-brochures", title: "Holiday brochures", client: "Qatar Airways × Satguru", year: "2023", d: ["Print"], art: "print", c: ["#5c0632", "#f2e6d0", "#c9a45c"] },
  { slug: "alonefx-identity", title: "Studio identity", client: "Alone FX", year: "2022", d: ["Branding"], art: "brand", c: ["#17262a", "#f2efe6", "#e85a1e"] },
  { slug: "gamebol-trailer", title: "Launch trailer", client: "Gamebol", year: "2024", d: ["Video", "Motion"], art: "film", c: ["#0a0a0a", "#7cf0c8", "#f5f5f5"] },
];

/** Brands & companies. Spellings still to confirm: "Sachi Stell", "Germen TMT", "Bhikkilal's" (§ 8.4). */
export const CLIENTS = [
  "FYNXT",
  "Chennai Super Kings",
  "Qatar Airways",
  "Turkish Airlines",
  "Ethiopian Airways",
  "Vision11",
  "Soccer School Qatar",
  "Gamebol",
  "FUNN88",
  "Bravia Hotel Group",
  "Germen TMT",
  "Sachi Stell",
  "Hypace Studio",
  "Bhikkilal's",
] as const;

export type Piece = { title: string; client: string; year: string; art: ArtKind; c: Palette };

export const catBy = (slug: FormatSlug): Format => CATS.find((c) => c.slug === slug)!;

/** Placeholder archive pieces for one format, cycling clients and palettes. */
export function pieces(cat: Format): Piece[] {
  const ci = CATS.indexOf(cat);
  return Array.from({ length: cat.n }, (_, i) => ({
    title: `${cat.name.replace(/s$/, "")} ${String(i + 1).padStart(2, "0")}`,
    client: CLIENTS[(ci * 3 + i) % CLIENTS.length],
    year: String(2022 + ((ci + i) % 5)),
    art: cat.art,
    c: PALETTES[(ci + i) % PALETTES.length],
  }));
}

/** Every piece in the archive (72). */
export const TOTAL_PIECES = CATS.reduce((a, c) => a + c.n, 0);

/** The career chart: each role on a 2022 → end-2026 axis, in decimal years. */
export type Role = {
  co: string;
  title: string;
  from: number;
  to: number;
  now?: boolean;
  years: string;
  text: string;
};

export const CAREER_START = 2022;
export const CAREER_END = 2027;

export const CAREER: Role[] = [
  {
    co: "FYNXT",
    title: "Graphic Designer, then Design Marketing Specialist",
    from: 2025.08,
    to: 2026.95,
    now: true,
    years: "Feb 2025 — now",
    text: "Product explainers, launch visuals and brand campaigns for a fintech audience, plus booth graphics and event collateral for the exhibition floor.",
  },
  {
    co: "Togwe",
    title: "Senior Graphic Designer & Motion Artist",
    from: 2023.0,
    to: 2025.08,
    years: "2023 — 2025",
    text: "Joined as a graphic designer and moved into motion. Digital campaigns, animated graphics and video edits for gaming and sports brands.",
  },
  {
    co: "Satguru Travel",
    title: "Graphic Designer",
    from: 2022.35,
    to: 2023.0,
    years: "2022 — 2023",
    text: "Travel brochures and itineraries, campaign visuals, and branding for events.",
  },
  {
    co: "Credo Planters",
    title: "Video Production Manager",
    from: 2022.08,
    to: 2022.4,
    years: "Feb — May 2022",
    text: "3D product films, from scripting and animation through sound design and the final edit.",
  },
  {
    co: "Alone FX",
    title: "Founder & lead creative",
    from: 2022.0,
    to: 2026.95,
    now: true,
    years: "2022 — now",
    text: "His own studio for branding and motion, plus freelance work for Zeebu, BigWaterProtocol and ABC Conclave.",
  },
];

export type Tool = { name: string; use: string; disciplines: DisciplineShort[] };

/** The toolkit: the software, and the disciplines each one serves. */
export const TOOLS: Tool[] = [
  { name: "Photoshop", use: "Image editing", disciplines: ["Print", "Campaign"] },
  { name: "Illustrator", use: "Vector graphics", disciplines: ["Branding", "Print"] },
  { name: "Figma", use: "UI and UX", disciplines: ["UI/UX", "Exhibition"] },
  { name: "After Effects", use: "Motion graphics", disciplines: ["Motion", "Campaign"] },
  { name: "Premiere Pro", use: "Video editing", disciplines: ["Video"] },
  { name: "Blender", use: "3D and CGI", disciplines: ["3D & CGI"] },
  { name: "AutoCAD", use: "Technical drawing", disciplines: ["Exhibition"] },
  { name: "Midjourney", use: "Concept exploration", disciplines: ["Concept"] },
];
