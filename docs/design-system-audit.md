# Design-system audit of prototype D, and the rules for theme round 2

Written 2026-12-04. Every number below was measured in the browser (computed styles via a script run on `d-home.html`, `d-about.html` and `d-work.html` with `?theme=persimmon`) at 1440×900, and again at 1280×720. Nothing is estimated.

Part 1 is the audit. Part 2 is the system rules every direction must answer. Part 3 is how the three directions answer them. The working versions are `public/prototypes/sys-*.html?sys=poster|spec|sequence`, and the comparison page is `public/prototypes/systems.html`.

---

## Part 1 · Audit

### 1.1 Type

**Distinct type combinations** (family × size × weight × line-height × tracking × case) on visible text:

| Page | Combinations at 1440×900 | Combinations at 1280×720 |
|---|---|---|
| Home | 24 | 23 |
| About | 21 | 21 |
| Work | 19 | 19 |

**Distinct font sizes across the three pages at 1440×900 (px):** 245, 216, 171, 121, 107, 99, 90, 75, 74, 59, 58, 43, 40, 34, 33, 28, 25, 23, 20, 19, 18, 17, 16, 15, 14, 13, 11, 10, 9. That is **29 sizes**. There is no scale: neighbours differ by 1–3px at the small end and by arbitrary jumps at the top.

**The largest text on each sheet is a different size and a different role:**

| Sheet | Largest text | Size | What it is in the DOM |
|---|---|---|---|
| Home · Reel | "NITIN KHATRI" | 216 | h1 |
| Home · Brands | the brand names | 74 | `li` (the h2 is 11px) |
| Home · Selected work | client names | 28 | `span` (the h2 is 11px) |
| Home · Expertise | "Nine crafts. One eye." | 99 | h2 |
| Home · Archive | "72 pieces across…" | 58 | `p` (no heading at all; Inter Tight, the body face) |
| Home · Contact | "Let's make the next one." | 171 | h2 |
| About · Maker | "Making images since childhood." | 121 | h1 |
| About · Path | "Many rooms. Often at once." | 90 | h2 |
| About · Studio | "Alone FX" wordmark | 43 | `b` (the h2 is 34px, in the body face) |
| About · Toolkit | element symbols "Ps", "Ai" | 107 | `div` (bigger than the h2 at 90) |
| Work · Cover | "ALL WORK" | 216 | h1 |
| Work · each craft | the numeral "01" | **245** | `span`, bigger than the page's h1 |

**Heading order.** Home: H1 216 → H2 **11** → H2 **11** → H2 99 → H3 40 (×9, all in the DOM, 8 hidden) → H2 171. Two section headings are styled as 11px mono captions, so the visual hierarchy and the document outline disagree. The archive sheet has no heading. About's studio h2 is set in the body face at 34px while the other h2s are display face at 90px. Work: the decorative numerals outrank the h1.

**Families.** Three families, four voices: Archivo at 62% width (poster), Archivo at 100% (headings), Inter Tight (text), JetBrains Mono (labels). The body face is also used as display in three places (archive line 58px, email 43px, studio h2 34px), so "display" has no consistent face.

**Uppercase mono labels** (11/10/9px JetBrains Mono, tracked .08–.12em): 137 elements on Home, 59 on About, 62 on Work's cover alone and 12–16 on each craft sheet. They carry section names, counts, years, button labels, tag pills, table headers and table data, so the label style means nothing in particular. Tracking alone has five values (0, .08, .085, .1, .11, .122em). This is the "developer tic" round 1 named.

**Text colour.** Four colours: ink (163 elements on Home), soft grey (110), orange (31), white (8). Soft grey is nearly as common as ink; it is used for secondary text, inactive states, metadata and instructions alike, which flattens the hierarchy.

### 1.2 Frame anatomy (every sheet, in order)

Slots: **eyebrow** (left | right) · **title** · **lede** · **body** · **primary action** · **secondary links** · **meta/footer**.

| Sheet | Eyebrow | Title | Lede | Body | Primary action | Secondary | Meta |
|---|---|---|---|---|---|---|---|
| Home · Reel | none | h1 name | yes, right-aligned | reel frame | none (pause control) | — | role · India (mono) |
| Home · Brands | "Brands & companies" \| "14 names" (the eyebrow *is* the h2) | none visible | sectors line, at the bottom | type wall | "See the selected work ↓" | — | — |
| Home · Selected work | "Selected work (8)" \| "Case studies" (eyebrow is the h2) | none | none | chips + Index/Grid + list + proof | "View case study →" (a span inside a link to `#`) | — | — |
| Home · Expertise | "Expertise" \| "09 crafts · 13 formats" | h2 99 | yes, right-aligned grey | nine plates | "17 pieces →" inside the open plate | — | — |
| Home · Archive | "The archive" \| "2022 — 2026" | none (a `p`) | — | two strips | "Browse all work →" | 13 format links | — |
| Home · Contact | "Contact" \| "India · working worldwide" | h2 171 | — | email, plate image | email | Copy, LinkedIn ↗ | footer: name · India, "About Nitin →", © |
| About · Maker | "About" \| "Graphic & motion · India" | h1 121 | two ledes | portrait + stats | none | — | figcaption |
| About · Path | "The path" \| "Hover a bar for the detail" | h2 90 | yes, right-aligned grey | Gantt chart + detail | none | — | axis years |
| About · Studio | "The studio" \| "Since 2022" | h2 34 inside a letter | — | letterhead + ledger | none | — | signature |
| About · Toolkit | "The toolkit" \| "08 elements" | h2 90 | yes, right-aligned grey | 4×2 table | none | — | — |
| Work · Cover | "Archive" \| "2022 — 2026", **then a second eyebrow** "Proof sheet" \| "One frame from every format" | h1 216 | yes | proof strip, switch, contents | "The stories behind it: selected case studies →" | 13 frames, 9 contents links | — |
| Work · Craft ×9 | "Discipline 01 / 09" \| "Contents ↑" | numeral 245 + h2 75 | desc | format runs | "Next · 02 Branding ↓" | — | Formats / Pieces / Kind (mono dl) |

**Where eyebrows earn their place:** brand count, the archive's year range, the studio's "Since 2022", the craft position "01 / 09". **Where they are filler:** "About" on the About page (the nav already says it), "Graphic & motion · India" (repeats the reel), "Expertise" over "Nine crafts", "09 crafts" over "Nine crafts" (says it twice), "Case studies" next to "Selected work", "Contact" over "Let's make the next one.", and "India" (appears in the reel, the about eyebrow, the contact eyebrow and the contact footer). Work's craft sheets print their number three times (eyebrow, numeral, rail).

**One H1 per page:** yes on all three. **Correct heading order:** no (see 1.1).

**Naming drift:** the Work page is called "Work" (nav), "All work" (h1), "Archive" (its own eyebrow), "The archive" (home sheet 5) and "Browse all work" (link). Disciplines are "crafts" in headings and "Discipline 01 / 09" in eyebrows.

### 1.3 Content density

Words in each sheet's body, links and buttons, and how many text elements are uppercase labels (1440×900; at 1280×720 the counts are the same except Selected work drops to 62 words because the project titles are hidden by a media query).

| Sheet | Height | Words | Links / buttons | Text elements | Uppercase labels | What a visitor should get in ~5 s |
|---|---|---|---|---|---|---|
| Home · Reel | 1.00 vh | 40 | 1 | 7 | 4 | Who this is, and that he moves things. ✔ |
| Home · Brands | 1.00 | 37 | 6 | 32 | 2 | Who he has worked for. ✔ |
| Home · Selected work | **1.03** (overflows by 23px) | 105 | 27 | 71 | 3 | That the work is good. ✖ Only one image is visible; the rest is a text list. |
| Home · Expertise | 1.00 | 89 | 9 | 85 | **46** | His range. ½: eight of nine crafts are shown only as rotated names. |
| Home · Archive | 1.00 | ~30 visible (566 in DOM) | 86 (72 tiles at tabindex −1) | 103 | **74** | Volume. ✔ |
| Home · Contact | 1.00 | 24 | 4 | 10 | 8 | How to reach him. ✔ |
| About · Maker | **1.02** | 73 | 0 | 15 | 7 | Who he is. ✔ |
| About · Path | 1.00 | 106 | 5 | 25 | 9 | How the career overlaps. ½ needs hover |
| About · Studio | 1.00 | 51 | 0 | 15 | 5 | He runs a studio. ✔ |
| About · Toolkit | 1.00 | 79 | 0 | 49 | 30 | Which tools. ✔ |
| Work · Cover | 1.00 | 171 | 26 | 67 | **62** | Size and shape of the archive. ½: busiest frame on the site. |
| Work · Craft sheets | 1.21–3.43 vh (3.73 at 720p) | 58–160 | 6–19 | 24–53 | 12–16 | The pieces. ✔ |

Density swings from 24 words (Contact) to 171 (Work cover), and from 1 to 27 interactive targets, with no budget behind it.

### 1.4 Links and actions

Twenty-three distinct interactive looks. Grouped by what they *do*:

| What it does | Looks in use |
|---|---|
| Go to another page | header text link with growing underline · `.cta` 2px orange underline ("Browse all work →") · mono uppercase link ("All work →", "About Nitin →") · whole plate · format links (grey text + superscript count) · contents rows · proof frames · strip tiles |
| Jump down/up this page | `.cta` ("See the selected work ↓") · mono link ("Contents ↑", "Next · 02 Branding ↓") · header pill ("Email") · brand names marked **↗** · rail pills |
| Leave the site | `.ul` 1px underline ("LinkedIn ↗") |
| Change what is shown | chip buttons with a dot · Index/Grid segmented pill (grey track) · Stills/Motion segmented pill (outlined, ink fill), **two different looks for the same control** · hover-to-open plates · hover-to-show Gantt bars |
| Do something | Copy (mono uppercase pill) · Pause (round outline) · viewer Prev/Next/Close (outlined pills) |
| Open an item | index rows · grid cards · pieces · "View case study →" (a `.cta` span inside a card that links to `#`) |

**Same meaning, different look:** "go to Work" has five looks; the two segmented switches look different; in-page jumps use `.cta`, mono links and a pill.
**Same look, different meaning:** `.cta` is used for in-page jumps, cross-page links and a fake link inside a card. **↗ means "off-site" on LinkedIn and "has a case study on this page" on the brand wall.** The pill shape is used for the Email jump, Copy, both switches, viewer buttons, rail links *and* for non-interactive tags (plate formats, toolkit crafts). Orange marks emphasis, active state, link affordance, numbering, decoration, progress and focus: seven meanings.

### 1.5 Spacing and grid

**Spacing values in use (px) on Home:** 2, 4, 6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 27, 28, 36, 43, 48, 84. About adds 23, 34, 35, 58. Work adds 3, 7, 32, 54, 90. There is no scale; values in vh (1.6, 2, 2.2, 2.4, 2.6, 3, 4vh) are mixed with px and clamps.
**Sheet gaps:** 18, 27, 14, 21.6 and 19.8px on the six Home sheets.
**Gutter:** one token (`--g`, 18–48px), used consistently for side padding. Good.
**Columns:** there is no shared grid. Every sheet invents its own: `1fr auto`, `1fr 1.08fr`, `.9fr 1.25fr`, `1fr 1.15fr`, `18% 1fr`, `1fr minmax(260px,30%)`, `auto 1fr auto`, `minmax(200,280) 1fr`, 3, 4 and 4 equal columns. Nothing lines up from sheet to sheet.
**Repeated pattern:** "big heading left, grey paragraph right-aligned" appears on Reel, Expertise, Path and Toolkit, which works against the rule that every sheet has its own form.

### 1.6 Labels

Uppercase mono labels are the default way to say anything small: 137 on Home, 59 on About, 62 on the Work cover. They are used for headings, counts, buttons, tags, captions, table keys and table values. Most could be plain small text, and many could be cut (see the filler eyebrows in 1.2).

### 1.7 What the audit says, in one paragraph

D's sheets are strong as *forms*: each has a different body. What is missing is the frame around them. There is no type scale, so every sheet invents a size; no frame anatomy, so headings are sometimes captions and captions are sometimes headings; no density budget; no link language, so arrows, underlines, pills and colour each mean several things; and no grid. Round 1 changed fonts and colours inside that vacuum, which is why it read as a re-skin.

---

## Part 2 · The system rules (what every direction must decide)

These are fixed for all three directions. The directions differ in *how* they answer each one (Part 3).

### 2.1 Type scale
- A theme names **at most seven steps**: `display`, `h2`, `h3`, `lede`, `body`, `small`, plus one optional `data` step. Every piece of text uses one of them. No one-off sizes.
- `display` appears twice per page: the page's h1 (opening sheet) and the closing line (contact). Nothing else may be that big.
- On every sheet the heading (h1/h2) is the largest *text*. Type used as a picture (the brand wall, tool symbols, craft numerals) is allowed to be bigger, but only if it is not a heading and the direction says so.
- Display steps are fluid on `min(vw, vh)` because they must fit a full-screen frame; text steps are `clamp(px, vw, px)`.
- Heading order is strict: h1 → h2 → h3, no label-styled headings, and no heading-less sheets.
- One permitted variant: `.t-display.t-long` is a smaller display size for an h1 that has to sit beside a picture (About's "Making images since childhood."). Each direction sets its own size for it.

### 2.2 Frame anatomy
Every sheet is built from the same six slots, in markup, on every page (`.f-slug`, `.f-head` = `.f-title` + `.f-lede`, `.f-body`, `.f-foot` = `.f-action` + `.f-meta`). Each sheet declares its own facts as data (`data-name`, `data-facts`), and the system renders the slug from them, so a direction decides what the frame *says*, not only how it looks.

| Slot | Content | Rule |
|---|---|---|
| slug | where you are + facts | rendered from data; a direction may drop it |
| title | the one heading | required on every sheet |
| lede | one sentence: what to take from this frame | a direction sets the word limit or drops it |
| body | the sheet's own form (locked layout D) | required |
| action | the one way out of the frame | at most one |
| meta | supporting facts, secondary links | optional |
| picture (`.f-pic`) | a frame-level image beside the head (portrait, studio mark, Work contact sheet) | optional; only opening and statement sheets |

Sheet types: **opening** (Reel, Maker, Work cover: title is the h1), **proof** (Brands, Selected work, Archive, craft sheets: the body is the point), **statement** (Expertise, Path, Studio, Toolkit), **closing** (Contact).

### 2.3 Density budget
Each direction sets: words of copy outside the body form, interactive targets per frame, and whether anything is hidden behind hover.

### 2.4 Link and action taxonomy (one look per meaning)
| Meaning | Name | Examples |
|---|---|---|
| Takes you somewhere | **Go** | nav, "Browse all work →", "LinkedIn ↗", "Next: Branding ↓" |
| Changes what this frame shows, or does a thing here | **Act** | filters, Index/Grid, Stills/Motion, Copy, Pause, viewer arrows |
| Opens a piece of work | **Item** | index rows, cards, pieces, plates, frames |
| The site-wide way to reach Nitin | **Contact** | header Email, the email address |
A Go link inside a navigation list (the Archive formats, Work contents) uses `.go--list`: no underline until hover, because the list itself says "these are links" and twelve underlines in a row read as noise.

**Arrow rule (all directions):** → another page · ↓ ↑ further down or up this page · ↗ another site. No other glyphs on links. Non-interactive tags never use a button shape.

### 2.5 Spacing and grid
- One spacing scale on an 8px base: 4, 8, 12, 16, 24, 32, 48, 64.
- One 12-column grid with one gutter (`--g`) and one column gap (`--cg`) for every sheet. Slots sit on columns; directions choose which.
- Frame-level vertical gaps use one fluid token (`--fv`), not per-sheet vh values.

### 2.6 Accent and emphasis
- The accent has **exactly one meaning** per direction, written down.
- There is **one way** to emphasise a word, and it is not the accent unless the accent's one meaning is emphasis.
- Grey (secondary) is for secondary text only, never for a state.

### 2.7 Motion semantics
- Locked: the sheet slide (pin, scale .955, y −2vh, 22% shade, Lenis .11).
- Media moves because it is the work (reel, strips, hover zoom on pieces).
- A direction may add one more kind of movement and must say what it means.
- `prefers-reduced-motion` removes everything except state changes.

---

## Part 3 · Three directions

Each direction takes one process ink (Y, C, M) as its only signal colour, printed with black (K). That is a deliberate nod to Nitin's print work and it keeps the three honest: each gets one colour and one meaning for it.

| | **A · Poster** (Y) | **B · Spec sheet** (C) | **C · Sequence** (M) |
|---|---|---|---|
| Idea | One message per sheet, read at a glance, like a poster pulled off a screen. | Every frame documented, like a studio's production spec. Nothing hidden. | The site plays like an edit. Every sheet is a shot; picture first, caption after. |
| Rooted in | his screenprints, campaign and sports posters | exhibition drawings, print specs, his fintech day job | motion graphics, editing, storyboards |
| Frame order | title → body → action | slug → title + lede → body → action + meta | slate → body (picture) → caption (title + lede + action) |
| Slug | none | 4-cell data row on the 12-col grid | one-line slate: shot number, name, facts |
| Lede | opening sheets only, ≤ 20 words | every sheet, ≤ 30 words | every sheet, ≤ 20 words, as the caption |
| Type steps | 5: display, h2 (both Tanker), h3, lede/body, small (Familjen Grotesk) | 7: display, h2, h3, lede, body, small, data (all Switzer, tabular figures) | 7: display, h2 (Anybody, expanded), h3, lede, body, small (Hanken Grotesk), data (DM Mono, time and counts only) |
| Uppercase | display and h2 only (poster caps) | none anywhere | none anywhere |
| Density | ≤ 20 words outside the body, 1 action, collapsed items show names only | ≤ 60 words, every item labelled client · year · format, hover reveals nothing new | ≤ 30 words, the caption only |
| Go | underlined text, 2px | underlined text, 1px | underlined text, 1px |
| Act | square button, 2px ink outline; pressed = ink fill | 32px rectangle, 1px rule, radius 2; pressed = cyan wash + cyan rule | rounded transport pill; pressed = ink fill |
| Item hover | yellow plate slides under the name | cyan bar marks the row/frame | magenta playhead bar under the item |
| Accent means | **look here** (one plate per sheet: the emphasised word, or what you point at) | **state and guides** (current, selected, focus; crop marks and dimension lines) | **now** (the timeline playhead, the current shot, the current role) |
| Emphasis | the yellow plate | weight only | weight only |
| Rules | solid ink, 2px, no grey hairlines | 1px hairlines for tables, ink rules for frames | 1px grey |
| Extra motion | the plate wipes in (it is the "second pass" of the print) | none; state changes only | captions enter like title cards when their shot arrives; a timeline on every page tracks the scroll |
| Signature | the yellow plate | cyan dimension lines on media (format ratios) | the docked timeline + the career path as edit tracks |

**Exceptions each direction writes down**
- Poster: the craft sheets on Work use their numeral, set at display size, as the picture and drop the facts.
- Spec sheet: on sheets with a picture (About, Studio) the head has 7 columns, so the title and lede stack instead of sitting side by side.
- Sequence: four kinds of sheet put the caption before the body, like a title card. These are sheets whose caption sits beside a picture (About, Studio), the closing Contact, the Work cover (after its contact strip) and the tall craft sheets on Work, where a caption 3,000px down would never be seen.

**Recommendation: C · Sequence.** See `systems.html` for the reasoning; in short, it is the only one where the structure (full-screen sheets that slide like cuts), the motion and Nitin's main craft say the same thing, it keeps the work first on every sheet, and its timeline fixes the orientation problem the long Work page has without adding a new idea to learn.

### Invented or unconfirmed (all directions)
- All artwork, piece counts, project names and the 8 case studies are generated placeholders (from `shared.js`), as before.
- Copy that Nitin must still confirm is unchanged from D: "Making images since childhood", the "Before 2022 · self-taught" column, Alone FX client roles ("Freelance"), the sectors line.
- New copy written for this round (headings and ledes) only rephrases facts already in the handoff. Nothing new is claimed.
- Fonts: Tanker and Switzer (Fontshare, Indian Type Foundry, ITF Free Font License); Familjen Grotesk, Anybody, Hanken Grotesk, DM Mono (Google Fonts, OFL).
- New copy in this round, to confirm: Selected work lede "Eight projects, each told as a case study: the brief, his part and what shipped"; Brands lede "Underlined names have a case study"; Path lede "Studio, in-house and freelance work have overlapped from the start"; Toolkit action "See it in the work →"; the Brands fact "Fintech to aviation" (taken from the unconfirmed sectors line).

---

## Part 4 · Files and how to look

| File | What it is |
|---|---|
| `public/prototypes/systems.html` | The comparison: shared rules, each system's rules with type and link specimens, then live previews; recommendation first |
| `sys-home.html`, `sys-about.html`, `sys-work.html` | D's three pages rebuilt on the frame slots and data; the same markup serves all three systems |
| `sys.js` | Picks the system (`?sys=poster|spec|sequence`, else last choice, else Sequence), loads its fonts, adds the prototype switcher |
| `sys.css` | The shared base: tokens, type steps, link taxonomy, frame grid, every body form, the locked sheet mechanic's styles, mobile |
| `sys-poster.css`, `sys-spec.css`, `sys-sequence.css` | One file per system: only the answers to the rules in Part 2 |
| `sys-frame.js` | Slug rendering per system, contact sheet, nav, the locked sheet mechanic (copied from `d.js`), title cards, Sequence's timeline |

D (`d-*.html`) and round 1 (`themes.html`) are untouched and still work.

**Checked:** every page in every system at 1440 × 900 and 1280 × 720 (no slot overflows its sheet; no title clipped or overlapping its lede), at 375 px through an iframe (no horizontal overflow on any of the 9 pages or `systems.html`), and no console errors on any page. The Stills/Motion rebuild, timeline clicks, the viewer and deep links work. Not checked: real touch devices, Safari, and screen readers beyond the accessibility tree.
