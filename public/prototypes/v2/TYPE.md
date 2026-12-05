# v2 · type, colour and content rules

v1's layout and motion are locked. v2 adds one shared type system and tightens the words. Every size, colour and label on the three pages follows the rules below. The tokens live at the top of `v2.css`.

## 1. Type scale

| Role | Token | Face | Size (1280 → 1920) | Used for |
|---|---|---|---|---|
| Poster | per sheet | Archivo 900, 62% width, caps | fills the sheet | Page titles only: NITIN KHATRI, MAKING IMAGES SINCE CHILDHOOD, ALL WORK, LET'S MAKE THE NEXT ONE, the discipline numerals on Work |
| H2 | `--fs-h2` | Archivo 900, lh .9 | 71 → 106px | Section headlines: Many rooms, Tools change, each discipline on Work |
| Statement | `--fs-statement` | Inter Tight 400 | 46 → 69px | A sheet's one-line claim: the archive count |
| H3 | `--fs-h3` | Archivo 800, lh 1.05 | 27 → 40px | The name of a thing: disciplines, formats |
| Item | `--fs-item` | Inter Tight 500 | 24 → 28px | The main entry in a list: case-study clients |
| Lede | `--fs-lede` | Inter Tight 400, lh 1.38 | 19 → 22px | The paragraph that explains a sheet; card titles; the contents entries |
| Body | `--fs-body` | Inter Tight 400, lh 1.5 | 16px | Reading text, buttons, links |
| Small | `--fs-small` | Inter Tight 400 | 14 → 15px | Secondary text: descriptions in lists, captions, years |
| Label | `--fs-label` | JetBrains Mono 500, caps, +.1em | 11px | Eyebrows, data, tags, the contact footer |

- **11px is the floor.** v1 had labels at 9 and 10px (tool tags, proof captions, contents formats). All are now 11px.
- **Three families, each with a job.** Archivo names things. Inter Tight explains them. JetBrains Mono labels and counts them. Mono is never used for sentences.
- **Every page title uses the poster voice.** About's headline was a fourth style (Archivo 900, sentence case). It now uses the same condensed caps as the home and work titles, so the three pages read as one publication.
- **Display sizes take the smaller of width and height.** That is why every sheet still fits exactly one screen at 1280×720, 1440×900 and 1920×1080.
- **Only the weights in use are loaded.** Inter Tight 300 and JetBrains Mono 400 were loaded but never used, so they're no longer requested.

## 2. Colour roles

| Token | Use | Contrast on paper |
|---|---|---|
| `--ink` #17262a | What you read first | 13.6:1 |
| `--soft` #5f6f72 | Supporting text, eyebrow right sides, separators | 4.6:1 |
| `--ac` #e85a1e | One emphasised word per headline, progress bars, the active-role marker, CTA underlines, focus ring. Large type only. | 3.1:1 |
| `--ac-text` #c4470f | Accent under 24px: hover on small links, counts | 4.6:1 |
| `--rule` | Dividers and tag outlines. Never text. | – |

**Change:** the 13 orange " / " separators on the brands wall are now soft grey. Orange is kept for meaning (headline emphasis, progress, "now", the hover underline), so it still stands out.

## 3. Eyebrows

**The rule.** Each eyebrow is a running head, like the top of a printed page: the section name, a hairline, then one fact. The name is a noun with no article. The fact is a count or a date range that the sheet proves. It is never an instruction, and never a repeat of the headline. The hairline joins the label to both margins, so no label floats on its own.

| Page · sheet | v1 | v2 | Why |
|---|---|---|---|
| Home · brands | Brands & companies / 14 names | Brands & companies / 14 brands | Plain count |
| Home · brands | 01–14 superscripts and ↗ marks on the names | removed | The numbers had no meaning. The ↗ also means "leaves the site" (LinkedIn), and six marks broke up the wall. Linked names still underline and show a preview on hover. |
| Home · selected work rows | 01–08 index numbers | removed | The projects have no order; the client name now starts the row |
| Home · selected work | Selected work (8) / Case studies | Selected work / 8 case studies | The count moved out of the title; the right side was a repeat |
| Home · disciplines | Disciplines / 9 practices, 13 formats | Disciplines / 13 formats | Nine rows are visible; "practices" was a third word for the same thing |
| Home · archive | The archive | Archive | No articles |
| About · profile | About / Graphic & motion · India | Profile | "About" repeated the nav; the right side repeated the lede |
| About · career | The path / Hover a bar for the detail | Career / 2022 — now | The instruction now sits in the paragraph, and says "select" so it also works on touch |
| About · toolkit | The toolkit / 08 elements | Toolkit / 8 tools | The periodic-table joke went with the letter symbols |
| About · toolkit cards | 01–08 index numbers | removed | The tools have no order |
| Work · cover | "Proof sheet / One frame from every format" label row | removed | Each frame is now captioned with its format name, so the strip explains itself. The row it freed lets captions run to two lines. |
| Work · proof captions | 01–13 | the format name, with ▶ for motion | 01–13 was a third numbering system next to the 01–09 disciplines. A name tells you what you are looking at. |

## 4. Wording

- **One name per thing.** The **9 disciplines** (Graphic design & print, Branding …) and the **13 formats** (Flyers, Social media …). v1 also called the disciplines "crafts" (About) and "practices" (Home), and Work filed things "by craft". All of these now say disciplines or formats.
- **Numbers.** Use numerals in labels and data ("8 tools", "13 formats"). Use words in prose ("nine disciplines"). Zero-pad only IDs: the 01–09 disciplines that link from Home to Work. Counts are never padded, so it's "9 disciplines" on About, "Formats 2 · Pieces 17" on Work, and "3 / 72" in the viewer.
- **Shorter, plainer lines.**
  - "The stories behind it: selected case studies →" is now "Selected case studies →".
  - "The schedule below is the honest version." is now "Select a role to see what it involved."
  - "The software behind the nine crafts, and which crafts each one serves." is now "The software, and the disciplines each one serves."
- **Unchanged:** the site still never asks for work, no facts were added, and the email still appears only in the contact sheet.

## 5. Layout fixes that came with the type

- **Home · selected work:** the rows now share the sheet's height, like Disciplines, instead of leaving the bottom third empty. They hold their place when you filter.
- **Home · disciplines:** the format column has a fixed width (`min(28vw, 420px)`), so the 11px tags stay on one line at 1280×720.
- **Work · contents:** entries are in sentence case (they had picked up the mono caps). The cover's spacing is slightly tighter, so it fits 1280×720. v1 was 1px over.
- **About · career on mobile:** the role bars now fill the width instead of running off-screen.

## 6. Small elements

Every small mark on the site follows one of these rules. Anything that didn't fit a rule was changed or removed.

**Shape says what it does.**

| Shape | Means | Where |
|---|---|---|
| Round pill, 36px | A button: it does something | Email (header), Copy email, viewer Close / ← / → |
| Round segmented toggle, 30px options in a 1px ink track | Choose one view | List / Grid (home), All / Stills / Motion (work) |
| Circle | Play or pause media | Showreel pause, ▶ on motion pieces |
| Square | Information to read | Format and discipline tags, frames, career bars, toolkit cards, the archive strips |

v1 drew the format and toolkit tags as round pills although nothing happens when you click them. They are now square, so round always means "press me".

**One "you are here" signal per kind of control.** Text controls (nav, the discipline filters) show the current one with a 1px underline. Pill controls show it with an ink fill. v1 used a third signal, an orange dot, on the filters. The two toggles also looked different: the home one was a grey track with a paper fill, the work one an ink outline with an ink fill. Both now use the work style.

**Each symbol means one thing.**

| Symbol | Means |
|---|---|
| → | Go to another place on this site |
| ↗ | Leave the site (LinkedIn only) |
| ↑ | Back up this page (Contents ↑) |
| ▶ | Motion piece |
| · | Separates details in a label |
| — | A range (2022 — now) |
| / | Separates names in a display list, or means "of" (01 / 09) |

**Registration marks (+).** These frame a plate: a picture shown as a printed piece. They sit on all four corners, centred on each corner, and appear only on plates: the About portrait and the work viewer. v1 had two marks set 18px off the portrait, and the top one sat just under the "Profile" label, so it read as a stray. The portrait caption now hangs below the bottom-left mark.

**Hover on list rows.** Both home lists (Selected work, Disciplines) behave the same: a paper-2 band, and the name steps 10px right and turns orange. Cards (toolkit) invert to ink. Nothing else moves, so the columns never jump.

**Career chart.** The bars carry the company name only, so nothing is cut off. v1 showed "Graphic Designer, then Design Marketing Speci…". The role title moved to the detail line in bold. A bar too short for its name (Credo Planters) shows the name just past its end. The hatched "Before 2022" column stays: it marks self-taught years that can't be dated. The orange tab on a bar's right edge means "still current".

**Kept on purpose.**

- The showreel timecode and "now playing" line: they show the motion craft.
- The hatching before 2022.
- The orange numerals on Work: they are the discipline IDs.
- The dotted leaders in the Work contents: they are the catalogue idiom.

**Footer.** "Nitin Khatri · India" is now "Nitin Khatri". India is already in the contact eyebrow on the same sheet.

## 7. To confirm before launch

- **Brand spellings, as they appear in the data:** "Sachi Stell", "Germen TMT", "Bhikkilal's". Are these exact?
- **Selected work rows** look clickable (hover band, preview), but case studies aren't built yet, so a click does nothing. Either build the case studies or turn off the hover band until they exist.
