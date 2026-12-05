# Handoff: theme round 2 (design system, not a re-skin)

Written 2026-12-04 at the end of the session that produced prototype D. Read this whole file before you touch anything. It carries everything agreed so far, how we work, and why theme round 1 was rejected.

---

## 1. Your role and who you're building for

**Your role.** You are a senior UI/UX designer and design engineer with decades of experience. The owner has said many times: decide as the expert. Don't just implement what's asked. Every element needs a reason tied to what the visitor needs. When you propose something, give a recommendation, not a menu.

**Who the site is for.** Nitin Khatri, a graphic and motion designer from India.
- **A lifelong maker:** making images since childhood, decades of practice.
- **Multidisciplinary:** nine crafts, practised as one eye:
  - Print & social
  - Branding
  - Campaign / Meta ads
  - Video editing
  - Motion graphics
  - 3D & CGI
  - Exhibition
  - UI/UX
  - Concept & storyboards
- **Current work:** Design Marketing Specialist at FYNXT (fintech), and founder of his own studio, Alone FX. He has also worked at Tagwo, Satguru Travel and Credo.
- **Clients:** FYNXT, Chennai Super Kings, Qatar Airways, Turkish Airlines, Ethiopian Airways, Vision11, Soccer School Qatar, Gamebol, FUNN88, Bravia Hotel Group, Germen TMT, Sachi Stell, Hypace Studio, Bhikkilal's.
- **Visual signatures in his own assets:** screenprints (`/assets/desk-closeup.webp`), a binary-code self-portrait (`/assets/portrait-binary.webp`), crop and registration marks, halftones.

**Who visits.** Art directors, creative leads, brand and marketing heads, and studios. They come to judge range, taste and craft in seconds, then make contact on their own.

## 2. Rules that never bend

1. **The site never asks.** No "looking for roles", "available", "open to work", "hire me" or "request résumé". Write as a confident studio, not a candidate. Contact is a confident closing line ("Let's make the next one.") plus email and LinkedIn.
2. **Never invent facts.** No made-up promises ("replies within a day"), numbers or client deliverables. Mark anything unconfirmed.
3. **Don't commit or push** unless asked. Other people commit to `main`. The current branch is `design/consistency`, and the prototype files are staged but not committed.
4. **Keep the user's email private.** It already appears in site content, so don't spread it further.

## 3. How we work (keep doing this)

- **Prototype competing directions before locking anything.** Use `/principle-exhaust-the-design-space`, then merge the best parts. The owner picks from real, working pages, not descriptions.
- **Use the skills:**
  - the `principle-*` skills, especially exhaust-the-design-space, experience-first, redesign-from-first-principles, subtract-before-you-add, minimize-reader-load and foundational-thinking
  - the web interface guidelines
  - `design-system`, `ui-ux-pro-max`, `frontend-design`, `brand`
- **Verify in the browser before you report.**
  - Dev server: http://localhost:3000. Prototypes are served at `/prototypes/*.html`.
  - Check at 1440×900 and 1280×720 with no console errors.
  - On phones (375px), measure overflow through an iframe; mobile emulation screenshots fail in the pane.
  - The Browser pane throttles rAF when hidden. Call `show_pane preview` and front the `seed` tab, or Lenis and GSAP timing will look broken when it isn't.
- **Report plainly:** what changed, why, and what's unverified or invented.
- **Next.js:** AGENTS.md says Next 16 differs from your training. Read `node_modules/next/dist/docs/` before writing any Next code. This only matters once we leave the prototypes.

## 4. What's locked: layout direction D (approved 2026-12-04)

The details are in `docs/ux-direction.md` under "Locked: direction D". In short:

- **Three pages:** Home is the proof, About is the person, and Work is the catalogue. The nav is Work · About · Email (a pill that jumps to the contact sheet).
- **Stacked sheets:** every section is a full-screen sheet. On desktop it pins at its bottom while the next sheet slides over it (scale .955, y −2vh, 22% ink shade, scrubbed). Lenis smooth scroll at lerp .11. Tall sheets ease back around the visible screen.
- **Home (6 sheets):**
  1. Reel framed on paper with crop marks, with the giant "NITIN KHATRI" in condensed caps
  2. Brands as a full type wall
  3. Selected work: index list plus a large proof frame, with an Index/Grid toggle and discipline chips (`?d=`, `?view=`)
  4. Expertise: "Nine crafts. One eye.", nine plates, one open at a time
  5. Archive: two moving strips plus every format
  6. Contact
- **About (5 sheets):**
  1. Maker: binary portrait, statement, numbers
  2. Path: a Gantt-style timeline of overlapping roles
  3. Alone FX studio letterhead and ledger
  4. Toolkit as a table of elements
  5. Contact
- **Work:**
  - Cover: proof sheet (one frame per format), "ALL WORK", lede, Stills/Motion switch, and a catalogue contents list of the 9 crafts.
  - One sheet per craft, each with its format runs.
  - A docked bottom running index with scrollspy.
  - A paper viewer (`<dialog>`) that steps through pieces.
  - Deep links: `?d=NN`, `?c=slug`, `?kind=`.
- **One consistent theme on every page.** No section switches to a dark mode; the owner disliked the old dark contact section.
- **Each section has its own form.** No two sheets may look alike; for example, expertise must not look like the selected-work list.
- **Still open:** content, headings, eyebrows and some visual elements will change in production. The structure and behaviour above will not.

**Files** (all in `public/prototypes/`):

| File | What it is |
|---|---|
| `d-home.html`, `d-about.html`, `d-work.html` | The three pages |
| `d.css` | Tokens, header, sheet system, contact sheet |
| `d.js` | `window.NKD = { init({page}), refresh, rebuild(render), scrollTo(el, immediate), reduceMotion }`. Mounts the shared contact sheet into `[data-contact]`, marks the current nav link, runs Lenis and the GSAP pinning. `docY()` measures pinned sheets through their pin-spacer. |
| `shared.js` | `window.NK`: DISC (9 disciplines → formats), CATS (13 formats, 72 placeholder pieces), PROJECTS (8 placeholder case studies), ROLES, CLIENTS, plus `pieces()`, `art()` and `esc()` |
| `shared.css` | Generated placeholder artwork |
| `index.html` | Layout comparison (A, B, D) |
| `a-cinema.html`, `b-index.html` | Round-1 layouts, kept for reference |

**Gotchas:**
- Never give an element an id that clashes with a `window` global (`frames`, `top`, `name`, `history`, `status`, `length`, `parent`). The pages use bare ids as globals.
- Pinned sheets get wrapped in `.pin-spacer`. Query `.s-disc`, not `children`.

## 5. Theme round 1: what was built and why it was rejected

**What was built:**
- `themes.css` and `theme.js`: `?theme=`, a switcher, localStorage, fonts loaded per theme.
- The comparison page `themes.html`.
- Hard-coded fonts and colours replaced by tokens:
  - type roles `--f-poster`, `--f-head`, `--f-text`, `--f-label`
  - poster controls `--poster-k`, `--poster-lh`, `--poster-stretch`, `--poster-shadow`
  - `--label-w`, `--label-ls`
  - `--ac-text`, `--mark`, `--shadow`
  - `.duo` duotone hooks on the two photographs
- **Themes:**
  - **Persimmon** (the original agent-picked default): cream #f2efe6, ink #17262a, orange #e85a1e; Archivo, Inter Tight, JetBrains Mono
  - **Proof:** white, carbon, Reflex Blue; League Gothic, Cabinet Grotesk, General Sans
  - **Two-Ink:** Riso blue, fluoro pink, misregistered headlines; Bricolage, Instrument Sans, Space Mono
  - **Edit Suite:** dark graphite, chroma green

**The owner's verdict, in their words (paraphrased).** "No vibes. It looks like work done, with no thought behind it. You just followed the current design pattern and content and made the theme fit."

They were explicit about what a theme is:
- how things are **structured**
- how **consistency** is kept
- the **semantics of each window frame** (each full-screen sheet)
- **how much content is visible** per frame
- how **headings, subheadings, body content and links** are built

A theme is the design system and its rules, not a palette.

**The lesson.** Round 1 swapped colours and font families into an unchanged structure. The previous session never audited the system underneath, and that audit is the work.

## 6. Your task: theme round 2

### A. Audit D as a system first

Write it up in `docs/design-system-audit.md`. Measure, don't guess; use JS in the browser to list computed styles.
- **Type:** list every distinct font-size, weight, line-height, letter-spacing and case across the three pages. Map each to the role it plays. Expect far too many one-off sizes: Round 1 found headline sizes like `min(16.6vw,24vh)`, `min(7.2vw,11vh)`, `min(6.4vw,10vh)`, `clamp(40px,5.2vw,84px)` and `min(8.4vw,13.5vh)` scattered with no scale.
- **Frame anatomy:** for every sheet, list what it contains, in order:
  - eyebrow (left and right labels)
  - title
  - lede
  - body
  - primary action
  - secondary links
  - footer or meta

  Where do eyebrows say something useful, and where are they filler? Is there one H1 per page and a correct heading order?
- **Content density:** how much each frame shows above the fold at 1440×900 and 1280×720, and what the visitor should take from each frame in about 5 seconds.
- **Links and actions:** every link style in use (nav, inline, `.cta`, `.ul`, pill, chips, "→" text links, rail links, card links). Which mean the same thing but look different? Which look the same but do different things?
- **Spacing and grid:** paddings, gaps and column systems in use. Is there an actual grid?
- **Labels:** how often mono uppercase captions are used. Round 1 called them a developer tic.

### B. Define the system before any colour

Decide each of these:
1. **A type scale:** a small number of steps with names (display, h1, h2, h3, lede, body, small, label) and fixed relationships, fluid between breakpoints.
2. **The anatomy of a frame:** the fixed slots every sheet uses, and which slots each sheet type may drop.
3. **A density budget** per frame.
4. **Link and action taxonomy:** one look per meaning.
5. **Spacing scale and grid:** columns, gutters and the baseline rhythm.
6. **Rules for accent and emphasis:** what the accent means, and the one way to emphasise a word.
7. **Motion semantics:** what moves and why. It must fit the sheet mechanic.

### C. Explore 2–3 complete system directions

Each direction must have its own structure, frame semantics, type logic, link language and density, plus a palette and fonts, rooted in who Nitin is (§1). Build each as working pages on top of D's layout. The locked layout stays: same sheets, same order, same behaviour. Re-skinning is exactly what was rejected. Directions may change hierarchy, framing, grids, labels and how much shows per frame.

### D. Show and recommend

Build one comparison page that explains each direction's reasoning: the system first, then the visuals. Show it on all three pages, and recommend one.

**Done when:**
- the audit doc exists
- the 2–3 directions run on all three D pages
- the comparison page exists
- everything is verified in the browser (desktop sizes, 375px overflow, no console errors)
- the report flags anything invented

Keep `themes.css`/`theme.js` only if they serve the new work; replace them freely. Leave the round-1 themes available until the owner picks.

## 7. Still open (don't lose these)

- **Copy Nitin must confirm:**
  - "Making images since childhood"
  - the About path's "Before 2022 · self-taught" column
  - Alone FX client roles (currently just "Freelance")
  - the sectors line on the brands sheet
- **Placeholder content:** all artwork, piece counts and the 8 case studies are generated placeholders. Real assets are needed.
- **Before shipping:** `public/prototypes/` must be removed from `public/`.
- **After the theme is chosen:** build D in Next.js (`src/`), with Lenis, GSAP ScrollTrigger and `next/font`. The fonts used in round 1 are free for commercial use: Google fonts are OFL, and the Fontshare/ITF fonts use the ITF Free Font License.
- **Memory:** in `~/.claude/projects/.../memory/`, `portfolio-port-decisions.md` and `positioning-never-ask.md` record the same decisions.
