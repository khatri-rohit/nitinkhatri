# v2 decision log: the locked design for production

**Status (2026-12-05):** prototype **v2** (`public/prototypes/v2/`) is the locked design. The Next.js production build starts from it. Everything below has been agreed with the owner. Production may replace placeholder art and copy with real material, but it must not change these decisions without asking.

**Sources of truth, in order:**

1. `public/prototypes/v2/` is the reference build. Open `/prototypes/v2/index.html`, `about.html` and `work.html` on the dev server.
2. [`public/prototypes/v2/TYPE.md`](../public/prototypes/v2/TYPE.md) holds the type scale, colour roles, eyebrow table, wording, small-element rules and before/after tables.
3. This log covers what was decided, in what order, and what was fixed on the way.
4. `public/prototypes/v1/` is the same layout before the type pass, kept for comparison. Do not build from it.

Not for production: `systems.html`, the `sys-*` files, `themes.html`/`themes.css`/`theme.js`, the `d-*` pages and their CSS/JS. These were discussion rounds only.

---

## 1. How we got here

| Date | Decision |
|---|---|
| 2026-12-04 | Direction D layout locked: home = proof, about = the person, work = catalogue. Full-screen stacked sheets. One light theme. |
| 2026-12-04 | Theme round 1 (Two-Ink, Proof, Edit Suite, Persimmon) and round 2 (design systems: Poster, Spec, Sequence) were explored and shown in `themes.html` and `systems.html`. They were **for discussion only, not production.** |
| 2026-12-05 | **v1 built:**<br>• Home from the Downloads `d-home.html` (full-screen video reel), with the About section removed and a light contact sheet.<br>• About and Work from this repo's `d-about.html` / `d-work.html`, in the **Persimmon** theme.<br>• Every section is one full-screen sheet with the stacked slide. |
| 2026-12-05 | **v1 refinements:**<br>• Home archive became two continuous filmstrips running left and right, with no bottom tabs or menus.<br>• Disciplines columns aligned, with rows filling the sheet.<br>• The About studio (Alone FX) sheet is commented out for now.<br>• The toolkit uses real brand icons. |
| 2026-12-05 | v1 layout and motion **locked**. **v2** made as a copy for the type, colour and content pass. |
| 2026-12-05 | v2 type and content pass: one type scale, colour roles, eyebrow rules, one name per thing. |
| 2026-12-05 | v2 small-element pass: running heads, shape = meaning, one symbol per meaning, registration marks, unified hovers, filler removed. **v2 locked for production.** |

---

## 2. Locked: pages and sheets

Every section is one full-screen sheet (`min-height: 100svh`). On desktop, each sheet's content fits one screen at 1280×720, 1440×900 and 1920×1080. The exceptions are the Work discipline sheets, which are taller by design and scroll before they pin.

**Home (`/`), 6 sheets**
1. **Reel.** A full-bleed showreel on night `#0c0d0c` (the only dark area; it is the video).
   - Poster title NITIN KHATRI and a lede.
   - Bottom right: timecode, the now-playing title and client, a pause button (circle), and "Showreel 2026". An orange progress bar runs along the bottom.
2. **Brands & companies.** A display type wall of every brand, separated by soft " / ".
   - Running head: "Brands & companies ——— 14 brands".
   - Names that have a case study link to it, with an underline and a preview on hover. They carry no marker.
3. **Selected work.** Discipline filters (text buttons with counts, an underline on the active one) and a List / Grid toggle (segmented).
   - The list columns are client, project title, disciplines and year. There are no index numbers.
   - The rows share the sheet height, with one track per project.
   - Running head: "Selected work ——— 8 case studies".
4. **Disciplines.** Nine rows: ID 01–09, name, description, and format tags with counts.
   - Every row shares the same column tracks: `56px · 1.3fr · 1fr · min(28vw, 420px)`.
   - Each row links to `work.html?d=NN`.
   - Running head: "Disciplines ——— 13 formats".
5. **Archive.** The statement "**72** pieces across flyers, feeds, films, booths and screens." with a "Browse all work →" link.
   - Two filmstrips fill the rest of the sheet, edge to edge: the top one runs left at 80s, the bottom one right at 95s. Hover pauses both.
   - Running head: "Archive ——— 2022 — 2026".
6. **Contact.** Shared by all pages (light).
   - Poster headline "LET'S MAKE THE NEXT ONE."
   - The email address, a Copy email button (pill) and "LinkedIn ↗".
   - The desk-closeup plate.
   - Footer: "Nitin Khatri · About Nitin → / All work → · © 2026".
   - Running head: "Contact ——— India · working worldwide".

**About (`/about`), 4 sheets**
1. **Profile.**
   - Left: the binary portrait plate, with + marks on all four corners and the caption "Self-portrait · binary" below the bottom-left mark.
   - Right: the poster H1 "MAKING IMAGES SINCE **CHILDHOOD.**", a lede, a supporting paragraph, and the stats 9 disciplines · 13 formats · 14 brands · 72 pieces.
2. **Career.** H2 "Many rooms. Often at once." with a paragraph that ends "Select a role to see what it involved."
   - Gantt chart:
     - a hatched "Before 2022 · Self-taught, by making." column
     - axis 2022–2026
     - bars carry **the company only**, and a bar too short for its name shows the name past its end
     - an orange tab on a bar's right edge means current
   - Detail line: company, **title** in bold, description, dates.
   - Running head: "Career ——— 2022 — now".
3. **Toolkit.** H2 "Tools change. The **eye** doesn't."
   - 4×2 cards: a use label, the brand icon (from `tool-icons.js`), the tool name, and square discipline tags.
   - Cards invert to ink on hover.
   - Running head: "Toolkit ——— 8 tools".
4. **Contact** (shared).

The **Studio (Alone FX)** sheet is commented out and stays out. Alone FX is still mentioned in the profile paragraph and on the career chart.

**Work (`/work`)**
- **Cover:**
  - Running head: "Archive ——— 2022 — 2026".
  - Proof strip: one frame per format, captioned with the format name (▶ for motion), hidden on phones.
  - Poster "ALL WORK", a lede ("72 pieces across 13 formats, filed by discipline."), the All / Stills / Motion toggle (segmented, kept in `?kind=`) and "Selected case studies →".
  - Contents: three columns, each entry an orange ID, name, dotted leader and count, with its formats in mono below.
- **One sheet per discipline:**
  - Running head: "Discipline 01 / 09 ——— Contents ↑".
  - A big orange poster numeral, H2 name, lede, and a meta list (Formats · Pieces · Kind).
  - One run per format (name, piece count, Still/Motion · ratio, a grid of pieces).
  - A next-discipline link.
- **The rail:** a docked bottom pill index of 01–09 with the active one named, plus the kind toggle. It appears after the cover.
- **The viewer:** a paper dialog with + marks on all four corners, a count "3 / 72", Close (Esc) and ← → pills.
- **Deep links:** `?d=05` (discipline) and `?c=flyer` (format).
- **Contact** (shared).

---

## 3. Locked: motion

- **Smooth scroll:** Lenis (`lerp: 0.11`), driven by the GSAP ticker (`lagSmoothing(0)`).
- **Stacked slide (desktop, `min-width: 861px` only):**
  - Every sheet except the last pins at `bottom bottom` for one screen of scroll (`pinSpacing: false`) while the next sheet rises over it.
  - The covered sheet's body eases to `scale .955`, `y -2vh`, and its shade to `opacity .22` (ink), with `scrub: 0.6`.
  - Transform origin sits at the last visible screen of a tall sheet.
  - **One timeline owns both the pin and the scrub.** Separate scrub triggers on a pinned element fire one pin-length late; this was a bug in `d.js` and is fixed in v1/v2.
- **Binary portrait (2026-12-14):** drawn with WebGL in one draw call (`digits.ts`), at 60 steps a second on any screen, and it stops when covered or off screen. The 2D canvas version made about 6,000 draw calls a frame.
- **The hold (2026-12-14):** on Home and About, a sheet that fits one screen stands still for 0.35 screens of scroll after it lands, then the next one rises with the same motion. `HOLD` in `src/lib/sheets.tsx` is the one number to tune. Not on Work: its sheets are long and hold by themselves.
- **Re-measure** after images and fonts load. Call `refresh()` after list/grid changes and filters. Rebuild pins when Work swaps whole sheets (`rebuild()`).
- **Anchor links** scroll via Lenis to the pin-spacer position (`docY()` measures through `.pin-spacer`).
- **Phones and `prefers-reduced-motion`:** sheets simply stack, with no pins and no Lenis. The archive strips and reel crossfades stop.
- **Header:** fixed, with `mix-blend-mode: difference`, so it reads on the reel and on paper.
- **Cursor-following preview** (`.peek`): 340px 4:3, on list rows, linked brands and discipline rows. Off on touch and narrow screens.

---

## 4. Locked: theme and type (summary; full tables in TYPE.md)

- **Persimmon theme:**
  - paper `#f2efe6`, paper-2 `#e9e4d6`, ink `#17262a`, soft `#5f6f72`
  - accent `#e85a1e`, accent-text `#c4470f`
  - rule = ink at 16%, night `#0c0d0c`
- **Fonts:** Archivo (variable width; poster at 62% width, 900, caps), Inter Tight 400/500/600, and JetBrains Mono 500. Nothing else is loaded.
- **Type scale tokens:** `--fs-h2`, `--fs-statement`, `--fs-h3`, `--fs-item`, `--fs-lede`, `--fs-body` 16px, `--fs-small` 14–15px, `--fs-label` 11px (the floor).
  - Display sizes use `min(vw, vh)`.
  - Poster type is sized per sheet.
  - Every page title is poster type.
- **Colour roles:**
  - ink for what you read first
  - soft for supporting text (4.6:1)
  - accent for one emphasised word per headline, progress, "current", CTA underlines and the focus ring, at large sizes only (3.1:1)
  - accent-text for anything orange under 24px (4.6:1)
  - rule for dividers, never text

## 5. Locked: small-element rules (summary; full tables in TYPE.md)

- **Running head (eyebrow):** the section name (a noun, no article), a 1px hairline, then one fact (a count or date range). Never an instruction, never a repeat of the headline.
- **Shape = meaning:**
  - Round means you can press it: 36px pills, 30px segmented toggles in a 1px ink track, the rail, and circles for play/pause.
  - Square means you read it: tags, frames, bars, cards.
- **Active state:** text controls get a 1px underline; pill controls get an ink fill.
- **Symbols:**
  - → stays on site, ↗ leaves the site, ↑ goes back up the page, ▶ marks motion
  - · separates details, — marks a range
  - / separates names in a display list or means "of"
- **Registration marks (+):** only on plates (the portrait, the viewer). Four corners, 14px, centred on each corner, ink at 60%.
- **List hover:** a paper-2 band, and the name steps 10px and turns accent. Columns never move. Cards invert to ink.
- **Numbers:**
  - Numerals in labels, words in prose.
  - Zero-pad only IDs (disciplines 01–09); counts are never padded.
- **One name per thing:** **9 disciplines** and **13 formats**. Never "crafts" or "practices".

## 6. Content rules (standing)

- The site **never asks for work**: no "available", "open to work", "hire me", "looking for roles", or "request résumé".
- **Never invent facts.** Every client, role, date and number comes from the owner's material.
- The email appears only in the contact sheet (and the header's Email link to it). Don't spread it further.
- Copy voice: plain, specific, confident; sentence case; active verbs.

## 7. Corrections made along the way

| Problem | Fix |
|---|---|
| The slide-back started one pin-length late (`d.js`) | A single timeline owns pin + scrub |
| `id="frames"` clashed with `window.frames` | Renamed `reelFrames`. Never give an element an id equal to a window global (frames, top, name, history, status, length, parent). |
| Sheets overflowed one screen (About maker, home Selected work, Disciplines at 720p, Work cover at 720p) | Sizes use `min(vw, vh)`, rows split the sheet height, and the discipline format column is fixed |
| Disciplines columns misaligned between rows | Every row shares one track set; the hover no longer shifts columns |
| Home Selected work left the bottom third empty | Rows share the sheet height (`--rows` = project total) |
| About career bars ran off-screen on phones | Bars fill the width; narrow-bar labels are static on mobile |
| Work proof captions widened their columns and the page | `minmax(0, 1fr)` columns, two-line clamped captions |
| Labels at 9–10px | 11px floor |
| Three words for disciplines | "disciplines" and "formats" only |
| Long dashes in visible text (2026-12-14) | None, anywhere, page titles included: the owner finds they read as AI-written. Use "to" for ranges, a comma, "·" or a new sentence |
| Toolkit used letter symbols ("Ps", "Ai") | Real brand icons (Iconify "logos" set and Simple Icons, CC0) |

## 8. Open items (not decided; ask before acting)

1. ~~**Loading screen and binary portrait hover.**~~ Decided by the owner and built in the production port; see § 9.
2. **Case studies** (`/work/[slug]`) aren't designed yet; the old `/work/[slug]` route was removed in the port. Until then (2026-12-14) each Selected work row opens that project's exact place on the work page (`at` in `src/content/site.ts`).
3. **Real assets.** All art is placeholder (`shared.js` plates). The real showreel, pieces and project data are needed.
4. **Brand spellings to confirm:** "Sachi Stell", "Bhikkilal's". ("German TMT" confirmed from its own films.)
5. **Copy to confirm with Nitin:**
   - "Making images since childhood"
   - the "Before 2022 · Self-taught, by making." column
   - the career texts
6. **Reduced-motion paths** have not been tested in a real browser with the setting on.
7. **Not in scope yet:** Resend email/newsletter, SEO and the Vercel deploy.

## 9. Production port (Next.js), decided by the owner on 2026-12-05

| Decision | What was built |
|---|---|
| Delete the old components and start fresh | The old home, layout, gallery and transition components, `/work/[slug]` and `src/lib/motion.ts` were removed. One component per sheet, CSS Modules, typed content in `src/content`. |
| Libraries | GSAP + ScrollTrigger and Lenis in one client controller (`src/lib/sheets.tsx`). Google fonts through `next/font`: Archivo (variable, `wdth` axis), Inter Tight, JetBrains Mono. |
| Loader | Plays on every full page load (not on client navigation, not with reduced motion). "Nitin / Khatri" ink settles over the outline, the format counter runs to 13, the portrait plate wipes in, then the overlay lifts. It has a Skip intro button and a CSS failsafe at 4.5s. Smooth scroll waits for it. |
| Binary portrait hover | The About portrait is drawn in binary digits on a canvas. The digits fly in, a scan line sweeps across, and the cursor pushes digits away and warms them orange. Reduced motion shows the still image. |
| Header | Not fixed in view. It hides on scroll down and comes back on scroll up, near the top, or on keyboard focus. |
| 404 | One paper sheet in the v2 system: the running head "Not found / 404", a poster numeral, one line, and "Back home →" / "All work →", followed by the shared contact sheet. The header's Email pill works on every page. |
| Agent orb and cursor (2026-12-12) | A glass orb on every page, after Irakli Lolashvili's reference. It hovers over its own shadow and drifts between random places near the window edges. **It never goes to the pointer**; only its eyes follow it. Its colours (a WebGL shader, with a CSS gradient as fallback) change with its place, its speed (yellow and pink wash through) and what it is over (orange on paper, deep red on dark). **A click anywhere makes it throw a heart that lands on the click.** Hold the pointer still on an element with `data-agent` for 0.6s and it says one line from where it is (`src/content/agent.ts`). The native cursor is replaced by a light orange arrow with a white outline (Lucide "mouse-pointer-2"). Mouse and pen only; off on touch. With reduced motion it stays put and the heart appears without flying. The lens (text magnified inside the glass) is deferred; see `docs/agent-lens.md`. |

