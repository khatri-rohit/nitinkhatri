/**
 * Site content, ported from the locked v2 prototype (public/prototypes/v2/shared.js and the data
 * inline in index.html, about.html and work.html). The work itself is real and lives in content/work.ts.
 * Never invent facts here.
 */

import { WORK, type Piece } from "./work";

export type { Piece };

export const EMAIL = "nitinkhatri312@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/nitin-visualdesigner";

/** The kinds of generated placeholder art (see components/plate/Plate.tsx). Only the hero uses it now. */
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
    "Social",
    "Print",
    "Branding",
    "Campaign",
    "Motion",
    "3D & CGI",
    "Exhibition",
] as const;
export type DisciplineShort = (typeof DISCIPLINES)[number];

export type FormatSlug = keyof typeof WORK;

export type Discipline = {
    /** Zero-padded ID, 01–07. */
    n: string;
    short: DisciplineShort;
    name: string;
    /** Two things at most, for the work page's contents: it must fit one line. */
    note: string;
    desc: string;
    cats: FormatSlug[];
};

/** The seven disciplines, each owning the formats filed under it. */
export const DISC: Discipline[] = [
    {
        n: "01",
        short: "Social",
        note: "Feeds & posts",
        name: "Social media design",
        desc: "Match-day feeds, festive calendars and brand pages, made at volume.",
        cats: ["matchday", "brand-posts", "bigwater-feed", "jewellery"],
    },
    {
        n: "02",
        short: "Print",
        note: "Travel & sports flyers",
        name: "Flyers & print",
        desc: "Travel offers and academy launches, set for the feed and the noticeboard.",
        cats: ["travel", "academy"],
    },
    {
        n: "03",
        short: "Branding",
        note: "Identity & packaging",
        name: "Brand identity",
        desc: "Identity systems, packaging, labels and the merch a brand gets printed on.",
        cats: ["dhaaga", "taal", "packaging", "merch"],
    },
    {
        n: "04",
        short: "Campaign",
        note: "Ads & thumbnails",
        name: "Campaigns & ads",
        desc: "Static and video ads for fintech, fantasy sport and clean water, plus the thumbnails that sell them.",
        cats: ["ads", "contest-ads", "video-ads", "thumbnails"],
    },
    {
        n: "05",
        short: "Motion",
        note: "Explainers & invites",
        name: "Motion & video",
        desc: "Explainers, launch teasers, festive films, invitations and edits.",
        cats: ["explainers", "social-motion", "invitations", "edits"],
    },
    {
        n: "06",
        short: "3D & CGI",
        note: "CGI ads & product films",
        name: "3D & CGI",
        desc: "Impossible outdoor ads, product films, logo reveals and full 3D scenes.",
        cats: ["cgi-ads", "product-3d", "scenes-3d"],
    },
    {
        n: "07",
        short: "Exhibition",
        note: "Booths & expos",
        name: "Exhibition & events",
        desc: "Booths, expo announcements and the films from the floor.",
        cats: ["booths", "expo-posts", "event-films"],
    },
];

export type Format = {
    slug: FormatSlug;
    name: string;
    /** CSS aspect-ratio of the run's tiles, e.g. "4 / 5". A piece of another shape sits whole inside it. */
    ratio: string;
    /** Pieces in the format. */
    n: number;
    video?: boolean;
};

const fmt = (
    slug: FormatSlug,
    name: string,
    ratio: string,
    video?: true,
): Format => ({ slug, name, ratio, n: WORK[slug].length, video });

/** The formats, in discipline order. */
export const CATS: Format[] = [
    fmt("matchday", "Match-day feeds", "1 / 1"),
    fmt("brand-posts", "Brand & festive posts", "1 / 1"),
    fmt("bigwater-feed", "Campaign feeds", "1 / 1"),
    fmt("jewellery", "Jewellery posts", "4 / 5"),
    fmt("travel", "Travel flyers", "2 / 3"),
    fmt("academy", "Sports academy flyers", "4 / 5"),
    fmt("dhaaga", "Dhaaga: brand & campaign", "4 / 5"),
    fmt("taal", "Taal: brand & campaign", "2 / 3"),
    fmt("packaging", "Packaging & labels", "4 / 3"),
    fmt("merch", "Merch & applications", "1 / 1"),
    fmt("ads", "Ad creatives", "16 / 9"),
    fmt("contest-ads", "Contest ads", "9 / 16"),
    fmt("video-ads", "Video ads", "16 / 9", true),
    fmt("thumbnails", "YouTube thumbnails", "16 / 9"),
    fmt("explainers", "Explainers & films", "16 / 9", true),
    fmt("social-motion", "Social & festive motion", "9 / 16", true),
    fmt("invitations", "Invitation videos", "16 / 9", true),
    fmt("edits", "Edits", "16 / 9", true),
    fmt("cgi-ads", "CGI ads", "9 / 16", true),
    fmt("product-3d", "Product films & logos", "16 / 9", true),
    fmt("scenes-3d", "3D scenes", "64 / 27", true),
    fmt("booths", "Booths & structures", "16 / 9"),
    fmt("expo-posts", "Expo announcements", "1 / 1"),
    fmt("event-films", "Event films", "16 / 9", true),
];

export type Project = {
    slug: string;
    title: string;
    client: string;
    year: string;
    d: DisciplineShort[];
    /** Where the project starts on the work page: a format, or one piece in it ("academy-7" is the 7th academy flyer). */
    at: FormatSlug | `${FormatSlug}-${number}`;
    /** The piece that stands for the project in previews: one a visitor also sees on arriving at `at`. */
    cover: Piece;
};

/** Selected work: each project opens its own place on the work page. */
export const PROJECTS: Project[] = [
    {
        slug: "cgi-ads",
        title: "CGI ads in real locations",
        client: "German TMT × FYNXT × Om Yash Projects",
        year: "",
        d: ["3D & CGI", "Campaign"],
        at: "cgi-ads",
        cover: WORK["cgi-ads"][0],
    },
    {
        slug: "product-3d",
        title: "3D product films & logo reveals",
        client: "Malhaar",
        year: "",
        d: ["3D & CGI"],
        at: "product-3d",
        cover: WORK["product-3d"][0],
    },
    {
        slug: "fynxt-explainers",
        title: "Product explainers & ads",
        client: "FYNXT",
        year: "2025",
        d: ["Motion", "Campaign"],
        at: "explainers",
        cover: WORK.explainers[0],
    },
    {
        slug: "fynxt-expo",
        title: "Expo booths & announcements",
        client: "FYNXT",
        year: "2026",
        d: ["Exhibition"],
        at: "booths",
        cover: WORK.booths[0],
    },
    {
        slug: "vision11-campaign",
        title: "Match-day feeds & app campaign",
        client: "Vision11",
        year: "2023",
        d: ["Social", "Campaign"],
        at: "matchday",
        cover: WORK.matchday[0],
    },
    {
        slug: "satguru-travel",
        title: "Travel flyers & company film",
        client: "Satguru Travel × Qatar Airways",
        year: "2023",
        d: ["Print", "Motion"],
        at: "travel",
        cover: WORK.travel[0],
    },
    {
        slug: "super-kings-academy",
        title: "Academy launch in Qatar",
        client: "Super Kings Academy",
        year: "2026",
        d: ["Print", "Social"],
        at: "academy",
        cover: WORK.academy[0],
    },
    {
        slug: "soccer-schools-qatar",
        title: "Camps & season campaigns",
        client: "Soccer Schools Qatar",
        year: "2026",
        d: ["Print"],
        at: "academy-7",
        cover: WORK.academy[8],
    },
    {
        slug: "dhaaga",
        title: "Brand book & campaign",
        client: "Dhaaga",
        year: "",
        d: ["Branding", "Campaign"],
        at: "dhaaga",
        cover: WORK.dhaaga[0],
    },
    {
        slug: "taal",
        title: "Festival identity & posters",
        client: "Taal",
        year: "",
        d: ["Branding"],
        at: "taal",
        cover: WORK.taal[0],
    },
    {
        slug: "bigwater",
        title: "Clean-water campaign",
        client: "BigWaterProtocol",
        year: "",
        d: ["Campaign", "Social"],
        at: "bigwater-feed",
        cover: WORK["bigwater-feed"][3],
    },
    {
        slug: "colorcaratiers",
        title: "Jewellery feed",
        client: "ColorCaratiers",
        year: "",
        d: ["Social"],
        at: "jewellery",
        cover: WORK.jewellery[1],
    },
];

/** The hero showreel film (1080p, no sound; the original is NK_Hero_Trailer_v01.mp4 in public/assets-src). */
export const SHOWREEL_VIDEO = "/work/hero-reel-368527.mp4";

/** Poster for the motion reel. The film URL is resolved on the server in lib/reel.ts. */
export const REEL_POSTER = "/assets/reel.webp";
/** Length of the source film, in seconds. */
export const REEL_SECONDS = 948;

/** The curriculum vitae: eight plates from Figma, served as a PDF. */
export const CV_FILE = "/assets/Nitin_Khatri_CV.pdf";

/** The hero showreel's stand-in frames: placeholders until the real reel video arrives. Leave as is. */
export const SHOWREEL: {
    slug: string;
    title: string;
    client: string;
    art: ArtKind;
    c: Palette;
}[] = [
    {
        slug: "fynxt-explainers",
        title: "Product explainers",
        client: "FYNXT",
        art: "motion",
        c: ["#0f1c22", "#e85a1e", "#f2efe6"],
    },
    {
        slug: "csk-matchday",
        title: "Match-day social",
        client: "Chennai Super Kings",
        art: "social",
        c: ["#f6c21c", "#0b3a7a", "#fff8e0"],
    },
    {
        slug: "fynxt-expo",
        title: "Expo booth & floor graphics",
        client: "FYNXT",
        art: "expo",
        c: ["#e9e4d6", "#17262a", "#e85a1e"],
    },
    {
        slug: "credo-film",
        title: "3D product film",
        client: "Credo Planters",
        art: "cgi",
        c: ["#1d2a1f", "#9fd36b", "#eef3e4"],
    },
    {
        slug: "vision11-launch",
        title: "App launch campaign",
        client: "Vision11",
        art: "ads",
        c: ["#d4202c", "#111111", "#ffffff"],
    },
    {
        slug: "qatar-brochures",
        title: "Holiday brochures",
        client: "Qatar Airways × Satguru",
        art: "print",
        c: ["#5c0632", "#f2e6d0", "#c9a45c"],
    },
    {
        slug: "alonefx-identity",
        title: "Studio identity",
        client: "Alone FX",
        art: "brand",
        c: ["#17262a", "#f2efe6", "#e85a1e"],
    },
    {
        slug: "gamebol-trailer",
        title: "Launch trailer",
        client: "Gamebol",
        art: "film",
        c: ["#0a0a0a", "#7cf0c8", "#f5f5f5"],
    },
];

/** Brands & companies: freelance clients only (FYNXT, Satguru, Credo and Togwe were employers, so they stay off the wall). Spellings still to confirm: "Sachi Stell", "Bhikkilal's" (§ 8.4). */
export const CLIENTS = [
    "Vision11",
    "Qatar Airways",
    "Turkish Airlines",
    "Ethiopian Airways",
    "Super Kings Academy",
    "Chennai Super Kings",
    "Soccer Schools Qatar",
    "BigWaterProtocol",
    "Zeebu",
    "ColorCaratiers",
    "Dhaaga",
    "Taal",
    "ABC Conclave",
    "Gamebol",
    "FUN88",
    "Bravia Hotel Group",
    "German TMT",
    "Sachi Stell",
    "Hypace Studio",
    "Bhikkilal's",
] as const;

export const catBy = (slug: FormatSlug): Format =>
    CATS.find((c) => c.slug === slug)!;

/** The pieces of one format, in order. */
export const pieces = (cat: Format): readonly Piece[] => WORK[cat.slug];

/** Every still, one from each run in turn (first of each format, then the second…): the moving strips. */
export const STILL_RUN: { p: Piece; c: Format }[] = CATS.filter((c) => !c.video)
    .flatMap((c) => pieces(c).map((p, i) => ({ p, c, i })))
    .sort((a, b) => a.i - b.i)
    .map(({ p, c }) => ({ p, c }));

/** Every piece on show. */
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
        years: "Feb 2025 to now",
        text: "Product explainers, launch visuals and brand campaigns for a fintech audience, plus booth graphics and event collateral for the exhibition floor.",
    },
    {
        co: "Togwe",
        title: "Senior Graphic Designer & Motion Artist",
        from: 2023.0,
        to: 2025.08,
        years: "2023 to 2025",
        text: "Joined as a graphic designer and moved into motion. Digital campaigns, animated graphics and video edits for gaming and sports brands.",
    },
    {
        co: "Satguru Travel",
        title: "Graphic Designer",
        from: 2022.35,
        to: 2023.0,
        years: "2022 to 2023",
        text: "Travel brochures and itineraries, campaign visuals, and branding for events.",
    },
    {
        co: "Credo Planters",
        title: "Video Production Manager",
        from: 2022.08,
        to: 2022.4,
        years: "Feb to May 2022",
        text: "3D product films, from scripting and animation through sound design and the final edit.",
    },
    {
        co: "Alone FX",
        title: "Founder & lead creative",
        from: 2022.0,
        to: 2026.95,
        now: true,
        years: "2022 to now",
        text: "His own studio for branding and motion, plus freelance work for Zeebu, BigWaterProtocol and ABC Conclave.",
    },
];

export type Tool = {
    name: string;
    use: string;
    disciplines: DisciplineShort[];
};

/** The toolkit: the software, and the disciplines each one serves. */
export const TOOLS: Tool[] = [
    {
        name: "Photoshop",
        use: "Image editing",
        disciplines: ["Social", "Print"],
    },
    {
        name: "Lightroom",
        use: "Photo grading",
        disciplines: ["Social", "Print"],
    },
    {
        name: "Illustrator",
        use: "Vector graphics",
        disciplines: ["Branding", "Print"],
    },
    {
        name: "InDesign",
        use: "Page layout",
        disciplines: ["Print", "Branding"],
    },
    { name: "Figma", use: "UI and UX", disciplines: ["Social", "Exhibition"] },
    {
        name: "After Effects",
        use: "Motion graphics",
        disciplines: ["Motion", "Campaign"],
    },
    { name: "Premiere Pro", use: "Video editing", disciplines: ["Motion"] },
    { name: "Vegas Pro", use: "Video editing", disciplines: ["Motion"] },
    { name: "Audition", use: "Sound editing", disciplines: ["Motion"] },
    {
        name: "Blender",
        use: "3D and CGI",
        disciplines: ["3D & CGI", "Exhibition"],
    },
    { name: "AutoCAD", use: "Technical drawing", disciplines: ["Exhibition"] },
    {
        name: "Midjourney",
        use: "Concept exploration",
        disciplines: ["Campaign"],
    },
];
