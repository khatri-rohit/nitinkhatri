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

**Change:** the 15 orange " / " separators on the brands wall are now soft grey. Orange is kept for meaning (↗ marks the brands that have a case study, and the hover underline), so it still stands out.

## 3. Eyebrows

**The rule.** The left side names the section: a noun, no article, matching the nav. The right side is either one fact the sheet proves (a count or a date range) or a key to a symbol on the sheet. It is never an instruction, and never a repeat of the headline.

| Page · sheet | v1 | v2 | Why |
|---|---|---|---|
| Home · brands | Brands & companies / 16 names | Brands & companies / 16 brands · ↗ has a case study | The ↗ mark had no key |
| Home · brands | 01–16 superscripts on every name | removed | The numbers had no meaning; the names are the content |
| Home · selected work | Selected work (8) / Case studies | Selected work / 8 case studies | The count moved out of the title; the right side was a repeat |
| Home · disciplines | Disciplines / 9 practices, 13 formats | Disciplines / 13 formats | Nine rows are visible; "practices" was a third word for the same thing |
| Home · archive | The archive | Archive | No articles |
| About · profile | About / Graphic & motion · India | Profile | "About" repeated the nav; the right side repeated the lede |
| About · career | The path / Hover a bar for the detail | Career / 2022 — now | The instruction now sits in the paragraph, and says "select" so it also works on touch |
| About · toolkit | The toolkit / 08 elements | Toolkit / 8 tools | The periodic-table joke went with the letter symbols |
| About · toolkit cards | 01–08 index numbers | removed | The tools have no order |

## 4. Wording

- **One name per thing.** The **9 disciplines** (Graphic design & print, Branding …) and the **13 formats** (Flyers, Social media …). v1 also called the disciplines "crafts" (About) and "practices" (Home), and Work filed things "by craft". All of these now say disciplines or formats.
- **Numbers.** Use numerals in labels and data ("8 tools", "13 formats"). Use words in prose ("nine disciplines"). Zero-pad only indexes that act as IDs (the 01–09 disciplines that link from Home to Work).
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

## 6. To confirm before launch

- **Brand spellings, as they appear in the data:** "Sachi Stell", "Germen TMT", "Bhikkilal's". Are these exact?
- **Credo Planters:** the bar on the career chart is too short to show the full name at desktop sizes. The detail row shows it on select.
