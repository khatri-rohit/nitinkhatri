# Nitin Khatri — Portfolio

Next.js port of the "Nitin Khatri Portfolio" Claude artifact. Goal of this phase: **1:1 visual and motion parity** with the artifact, in maintainable code. Improvements come later.

## Stack

- Next.js 16 (App Router, Cache Components) + React 19 + TypeScript
- GSAP 3.15.1 + ScrollTrigger (`@gsap/react` `useGSAP`) and Lenis 1.3.29 — same versions the artifact bundled
- `next/font` for Archivo, Inter Tight, JetBrains Mono (self-hosted)
- Plain global CSS (no Tailwind runtime)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Layout

| Path | What it is |
| --- | --- |
| `src/app/layout.tsx` | Fonts, metadata, pre-paint motion script, work-transition host |
| `src/app/page.tsx` | Home page (intro, hero, brands, disciplines, experience, toolkit, contact) |
| `src/app/work/layout.tsx` | Gallery — lives in the layout so it stays mounted across `/work` ↔ `/work/[slug]` |
| `src/app/work/**/page.tsx` | Metadata + static params only |
| `src/components/home/HomeMotion.tsx` | **All home-page animation**: Lenis, intro timeline, hero reveal, scroll reveals, stacked sheets, magnetic email |
| `src/components/binary/BinaryPortrait.tsx` | Canvas "binary code" portrait (particles, cursor repel, scan line) |
| `src/components/work/*` | Gallery, "Selected work." page transition and its host |
| `src/content/site.ts` | All copy and data: brands, disciplines, roles, tools, gallery categories/items |
| `src/lib/motion.ts` | Reduced-motion helper, intro session flag, pre-paint script |
| `src/app/globals.css` | The artifact's compiled stylesheet, verbatim (see header comment) |
| `public/assets` | Images and the two portrait luminance grids |

## Adding gallery work

Add items to a category's `items` array in `src/content/site.ts` and put files under `public/work/…`:

```ts
{ src: "/work/flyers/launch.webp", title: "Launch flyer", client: "FYNXT", year: "2025" }
// video categories: { src: "/work/motion/explainer.mp4", poster: "/work/motion/explainer.webp", title: "…" }
```

Empty categories show "On the press" placeholder plates automatically.

## Parity notes

- `globals.css` keeps the artifact's override chains (some selectors are redefined several times; the last one wins). Consolidate only with screenshot comparison.
- Kept as-is from the artifact, flagged for the improvement phase:
  - The "Let’s talk" button clips to "LET’S" (`.roll` shrinks inside the flex button).
  - Unused CSS for `.plate*`, `.hero__plate`, `.brandgroup`, `.reveal-ready`.
- Dropped: JS that animated elements the artifact never rendered (`.plate`, `.hero__portrait-block`) — no visible effect.
- Routing: the artifact's `#gallery` / `#gallery-<slug>` hashes are now real routes `/work` and `/work/<slug>`.
