export const EMAIL = "nitinkhatri312@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/nitin-visualdesigner";

export const BRANDS = [
  "Germen TMT",
  "Sachi Stell",
  "Hypace Studio",
  "Bhikkilal's",
  "Chennai Super Kings",
  "Soccer School Qatar",
  "Vision11",
  "Gamebol",
  "FUNN88",
  "Qatar Airways",
  "Turkish Airlines",
  "Ethiopian Airways",
  "Bravia Hotel Group",
] as const;

export type Discipline = { n: string; name: string; desc: string };

export const DISCIPLINES: Discipline[] = [
  { n: "01", name: "Graphic design & print", desc: "Posters, brochures, social posts, and decks." },
  { n: "02", name: "Branding", desc: "Logos, identity systems, brand kits, and applications." },
  { n: "03", name: "Campaign & Meta ad design", desc: "Static and video ads, plus format variations." },
  { n: "04", name: "Video editing", desc: "Corporate films, documentaries, and product edits." },
  { n: "05", name: "Motion graphics", desc: "Explainers, UI motion, titles, intros, and outros." },
  { n: "06", name: "3D animation & CGI", desc: "Product films, CGI ads, and production breakdowns." },
  { n: "07", name: "Exhibition design", desc: "Booths, layouts, fascia, signage, and wall graphics." },
  { n: "08", name: "UI/UX & web", desc: "Interfaces, layouts, prototypes, and interactions." },
  { n: "09", name: "Concept & visualization", desc: "Sketches, storyboards, and style frames." },
];

export type Role = { company: string; date: string; title: string; text: string; current: boolean };

export const ROLES: Role[] = [
  {
    company: "FYNXT",
    date: "Feb 2025 to now",
    title: "Graphic Designer, then Design Marketing Specialist",
    text: "Product explainers, launch visuals, and brand campaigns for a fintech audience, plus booth graphics and event collateral for the exhibition floor.",
    current: true,
  },
  {
    company: "Togwe Private Limited",
    date: "2023 to 2025",
    title: "Senior Graphic Designer & Motion Graphic Artist",
    text: "Joined as a graphic designer and moved into motion. Digital campaigns, animated graphics, and video edits for gaming and sports brands.",
    current: false,
  },
  {
    company: "Satguru Travel",
    date: "2022 to 2023",
    title: "Graphics Designer",
    text: "Travel brochures and itineraries, campaign visuals, and branding for events.",
    current: false,
  },
  {
    company: "Credo Planters",
    date: "Feb to May 2022",
    title: "Video Production Manager",
    text: "3D product films, from scripting and animation through sound design and the final edit.",
    current: false,
  },
  {
    company: "Alone FX",
    date: "2022 to now",
    title: "Founder & Lead Creative, plus freelance",
    text: "My own studio for branding and motion. Freelance work for Zeebu, BigWaterProtocol, and ABC Conclave: social templates, infographics, presentations, and event identity.",
    current: false,
  },
];

export const TOOLS = [
  { name: "Photoshop", tag: "Image editing" },
  { name: "Illustrator", tag: "Vector graphics" },
  { name: "Figma", tag: "UI and UX" },
  { name: "After Effects", tag: "Motion graphics" },
  { name: "Premiere Pro", tag: "Video editing" },
  { name: "Blender", tag: "3D and CGI" },
  { name: "AutoCAD", tag: "Technical drawing" },
  { name: "Midjourney", tag: "Concept exploration" },
] as const;

export type WorkItem = {
  src: string;
  title: string;
  client?: string;
  year?: string;
  /** Video poster frame; when absent the video's first frame is shown. */
  poster?: string;
};

export type WorkCategory = {
  slug: string;
  name: string;
  desc: string;
  format: string;
  kind: "image" | "video";
  /** CSS aspect-ratio, e.g. "4 / 5". */
  ratio: string;
  items: WorkItem[];
};

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    slug: "flyer",
    name: "Flyers",
    desc: "Event, offer and product flyers, built for print and for sharing on screen.",
    format: "Print & digital, portrait",
    kind: "image",
    ratio: "4 / 5",
    items: [],
  },
  {
    slug: "social",
    name: "Social media",
    desc: "Post series, carousels and story templates that hold one look across a feed.",
    format: "Feed, carousel, story",
    kind: "image",
    ratio: "1 / 1",
    items: [],
  },
  {
    slug: "ads",
    name: "Ads campaign design",
    desc: "Meta and display campaigns, static and video, with every format variation.",
    format: "Meta, display, variations",
    kind: "image",
    ratio: "4 / 5",
    items: [],
  },
  {
    slug: "web",
    name: "Website UI/UX",
    desc: "Landing pages, product screens, prototypes and interaction design.",
    format: "Desktop & mobile screens",
    kind: "image",
    ratio: "16 / 10",
    items: [],
  },
  {
    slug: "branding",
    name: "Branding & printing",
    desc: "Logos, identity systems, brand kits and the print collateral that carries them.",
    format: "Identity, print, packaging",
    kind: "image",
    ratio: "4 / 3",
    items: [],
  },
  {
    slug: "motion",
    name: "Motion graphic videos",
    desc: "Product explainers, UI motion, titles, intros and outros.",
    format: "Explainers, UI motion",
    kind: "video",
    ratio: "16 / 9",
    items: [],
  },
  {
    slug: "invitation",
    name: "Invitation videos",
    desc: "Animated invites for weddings, launches and events, cut for the phone screen.",
    format: "Vertical, 9:16",
    kind: "video",
    ratio: "9 / 16",
    items: [],
  },
  {
    slug: "montage",
    name: "Montage",
    desc: "Fast-cut highlight and event montages paced to the music.",
    format: "Highlights, events",
    kind: "video",
    ratio: "16 / 9",
    items: [],
  },
  {
    slug: "cgi",
    name: "CGI & VFX",
    desc: "3D product films, CGI ads, compositing and production breakdowns.",
    format: "3D, compositing",
    kind: "video",
    ratio: "16 / 9",
    items: [],
  },
  {
    slug: "edit",
    name: "Video edits",
    desc: "Corporate films, documentaries and product edits, from rough cut to final grade.",
    format: "Corporate, documentary",
    kind: "video",
    ratio: "16 / 9",
    items: [],
  },
  {
    slug: "trailer",
    name: "Trailer videos",
    desc: "Teasers and trailers for launches, games and events.",
    format: "Teasers, trailers",
    kind: "video",
    ratio: "16 / 9",
    items: [],
  },
];

export const padIndex = (i: number) => String(i + 1).padStart(2, "0");

/** Binary-portrait sources: a luminance grid (hex digit per cell) plus a still for no-motion. */
export const PORTRAITS = {
  hero: { grid: "/assets/binary-grid.json", still: "/assets/portrait-binary.webp" },
  work: { grid: "/assets/work-grid.json", still: "/assets/work-binary.webp" },
} as const;
