# UX direction: from idea to production portfolio

Status: **superseded 2026-12-05 by [v2-decision-log.md](v2-decision-log.md).** Prototype v2 (`public/prototypes/v2/`) is the locked design for production. Its theme is Persimmon, with the type and element rules in `public/prototypes/v2/TYPE.md`. What follows is the history of direction D.

Earlier status: layout locked 2026-12-04, direction D. Theme (type, colour) was still open.

## Locked: direction D (2026-12-04)

The owner approved D as the design to build: `public/prototypes/d-home.html`, `d-about.html`, `d-work.html`, with shared chrome in `d.css` and `d.js`. Headings, eyebrows, copy and some visual elements will still change during production; the structure and behaviour below will not.

- **Pages:** Home is the proof, About is the person, and Work is the catalogue. Email goes to the shared contact sheet.
- **Motion:** every section is a full-screen sheet. On desktop each one pins at its bottom while the next slides over (scale .955, 22% shade). Smooth scroll uses Lenis.
- **Home (6 sheets):**
  - Reel on paper
  - Brands type wall
  - Selected work (index + proof frame, Index/Grid)
  - Expertise (nine plates)
  - Archive strips
  - Contact
- **About (5 sheets):**
  - Maker (binary portrait, numbers)
  - Path timeline (overlapping roles)
  - Alone FX studio
  - Toolkit as a table of elements
  - Contact
- **Work:**
  - Cover: proof sheet, title and contents.
  - One sheet per discipline, with its format runs.
  - A docked running index and a Stills / Motion switch, kept in `?kind=`.
  - A paper viewer.
  - Deep links: `?d=NN` and `?c=slug`.
- **One consistent theme on every page.** No section switches to a dark mode.

The rest of this document is the audit and proposal that led here.

**Positioning rule (set by the owner):** the site never asks. No "looking for roles", no "available for freelance", no "hire me". The work and the brand carry the authority, and the visitor reaches out on their own. Every line of copy has to read as a confident studio, not a candidate.

## 1. The honest audit

The site has a strong look: warm paper, orange ink, a heavy grotesk, print-shop crop marks. That part is worth keeping. Everything else is built around the designer, not the visitor.

What a visitor actually sees today, in order:

| # | Section | What it gives the visitor | Problem |
|---|---|---|---|
| 0 | Intro overlay (~2.4 s, first visit) | Name, a counter "00 / 13" | Delays the first look and explains nothing. The counter counts brands, which nobody can know. |
| 1 | Hero: binary self-portrait + headline | Who and what | Half of the first screen is a picture of Nitin, not of his work. The only button, "See the brands", leads to a list of names. |
| 2 | Brands wall (13 names, giant type) | Some credibility | Uses a full screen to show text. No logos, no link to any work for those brands. |
| 3 | "Browse by discipline" (9 rows) | Range | **Every row links to #contact.** It says "browse" and then sends people to the email. This breaks trust. |
| 4 | Experience + "2026 / Ten years of sheets pulled" | Career | The stamp means nothing, and the roles start in 2022, so "ten years" reads as false. |
| 5 | Toolkit (8 apps) | Skills | Software lists are a résumé item. They add no signal at this level. |
| 6 | Contact | Action | Read as job-seeking ("I'm looking for senior … roles", "Request the resume"). Fixed 2026-12-03: now a confident closing line with email and LinkedIn. |
| — | /work gallery | Work | **Has 0 pieces of work.** 11 categories × 3 dashed "On the press" plates. |

What's wrong at the root:

1. **The portfolio shows no work.** The home page has no work image above or below the fold, and the work page is empty. For a design portfolio, everything else comes after this.
2. **It has two taxonomies that don't match.** The home page has 9 *disciplines* and the gallery has 11 *categories*. Nothing links one to the other.
3. **The navigation mixes two models.** "Work" opens a page, while "Brands / Disciplines / Experience" scroll the home page. The anchor ids are also crossed: `#work` is the brands wall and `#brands` is the toolkit.
4. **The print metaphor is meant for the designer, not the reader.** "Front sheet", "the run it came from", "plate 03.2", "on the press", "sheets pulled": a recruiter has to decode each one. Keep the metaphor in the visuals and write the copy plainly.
5. **Work is sorted by file format (flyer, social, montage), not by project.** A hiring manager judges a project: the brief, Nitin's role, the system he built, and how it ran across formats. A pile of flyers shows output, not thinking.

## 2. Who visits, and what they need from each second

The visitors are decision makers: creative directors, brand and marketing leads, studio founders, and the recruiters who work for them. The site never names any of them or says what it wants from them. It shows them what they need to decide on their own.

| Time | What the visitor asks | What has to be on screen |
|---|---|---|
| 0–5 s | Who is this, what does he do, and is he at our level? | Name, role in plain words, and **moving work** (a reel) in the first viewport. |
| 5–60 s | Is the work good? Does it cover what we need? | 6–8 selected projects as large images, with known client names on them. |
| 1–4 min | How does he think? What was *his* part? | 2–3 case studies: brief → role → system → outputs → result. |
| Anytime | How do I reach him or share this? | An email that's always visible, LinkedIn, and a link to every project that can be shared. |

Every element on every page has to answer one of these questions. Anything that answers none of them gets cut.

## 3. Decision: multi-page, with a short scrolling home page

**This isn't a single-page site, and it isn't a site with a page for every topic.** It has three templates:

```
/                    Home           short scroll: reel → selected work → brands → about teaser → contact
/work                Work index     every project, filtered by discipline (?d=motion)
/work/[project]      Case study     one project, one URL; this is where most of the value is
/about               About          bio, portrait, experience, clients, tools
(contact)            no page        always in the header, plus the closing block on every page
```

Why a pure one-page site doesn't work:
- People forward portfolio links. A recruiter sends the creative director *"look at his CSK work"*, and that needs a URL for one project, not `/#work`.
- Search engines and LinkedIn previews need a separate title, description and OG image for each project.
- Skimming (the home page) and reading closely (a case study) are different modes. One long page makes people do both at once.

Why the site shouldn't have a page for everything:
- Brands, disciplines and tools are too thin to fill a page each. Split into pages, they'd become empty rooms, as the gallery is now.
- Fewer templates means each one gets polished (experience first: three polished pages beat ten rough ones).

Navigation becomes: **Work · About · email (button)**. That's it. "Brands", "Disciplines" and "Experience" leave the header, because they're sections, not destinations.

## 4. Page by page, and why each element is there

### Home: "show me you're good, fast"

1. **Header**: wordmark "Nitin Khatri", then Work and About, then a `Copy email` / `Email me` button. *Why:* the contact path has to be one click from anywhere, and a mailto alone fails on machines with no mail app, so copying the email is the fallback.
2. **Hero = the reel.** A full-width muted autoplaying showreel (30–60 s cut, with a poster frame and a pause button, and a still image under `prefers-reduced-motion`). Over it or beside it: *"Nitin Khatri — graphic & motion designer. Brand, campaign, motion and 3D for fintech, sport and travel."* *Why:* he's a motion designer, so proof that moves beats any sentence. The binary portrait moves to /about, where the person is the subject.
3. **Selected work**: 6–8 projects in a varied, editorial grid (big, small, wide, tall), each showing the client, the title and the disciplines. Hovering plays a short loop. *Why:* this answers "is the work good?" in one scroll. Varying the sizes signals curation: these are chosen, not dumped.
4. **Client strip**: 13 names on one quiet line, or logos if we can get permission. *Why:* it's credibility, not content, so it shouldn't take a full screen. Names with case studies link to them.
5. **About teaser**: two sentences ("Now: Design Marketing Specialist at FYNXT. Before: gaming and sports at Togwe, travel at Satguru. Studio: Alone FX.") and a link to /about. *Why:* it shows experience without making people read a timeline.
6. **Contact block** (shared with every page): a confident closing line ("Let's make the next one."), a large email with a copy button, and LinkedIn. No résumé link: a CV is something people ask for, not something the site offers.

Cut from home: the discipline index (it becomes the filter on /work), the full experience timeline (moves to /about), the toolkit (moves to /about), and the "2026 / ten years" stamp. The intro either goes, or runs ≤1.2 s and turns into the hero instead of covering it.

### /work: "let me find the kind of work I need"

- One taxonomy, used as filters: **All · Brand & Print · Campaigns & Social · Motion · 3D & CGI · Film & Edit · Exhibition · Web & UI**. This merges the 9 disciplines and the 11 categories. A project can carry several tags.
- The filter is stored in the URL (`/work?d=motion`), so every filtered view can be shared.
- A grid of project cards. The card is the same component as on home, so learning it once works everywhere.
- A filter with no projects in it doesn't show up. Empty plates never ship.

### /work/[project]: "how does he think, and what did he actually do?"

1. **Title block**: the project name, then a meta row: *Client · Year · Role · Disciplines · Team*. *Why:* "Role" answers the question every hiring manager has: what was yours?
2. **Hero media**: the strongest frame or clip, full bleed.
3. **Brief, in 2–3 lines**: the problem and the constraint. No essay.
4. **The work**: a sequence of media blocks (full, two-up, three-up, video, before/after). Captions only where they add something.
5. **Outcome (optional)**: numbers if there are real ones, otherwise what shipped and where.
6. **Next project**: a large link, so the visitor keeps reading instead of bouncing back to the index.

### /about: "who is he, can I trust this, how do I move him forward?"

- The binary portrait (it fits here) and a short first-person bio in present tense.
- Experience, as the current timeline with tightened copy.
- Clients, the full list. Tools, compact, one line each.
- LinkedIn and email, repeated here on purpose.

## 5. What carries over, and what changes

**Keep:** the palette, the type scale, crop marks as quiet ornament, the binary-portrait technique (on /about), the transition between pages, and the GSAP + Lenis motion, used to reveal work rather than to stage the designer.

**Change in the copy:** plain language. "Back to the front sheet" becomes "All work", "On the press" goes away, and "Work, sorted by the run it came from" becomes a plain heading. Fix the tense ("At FYNXT I turned…" → "At FYNXT I turn…", since it's his current job). Use sentence case consistently.

**Change in the content model:** today the model is `WorkCategory { items[] }`, a bin of files sorted by format. It becomes:

```ts
type Project = {
  slug: string; title: string; client: string; year: string;
  role: string; disciplines: Discipline[]; featured?: number; // home order
  cover: Media; summary: string; brief?: string; outcome?: string;
  blocks: MediaBlock[];   // the case-study body
};
```

From that one list come the home grid (`featured`), the /work filters (`disciplines`), the case-study pages, the next-project links, OG images and the sitemap.

**Engineering hygiene, from the web interface guidelines:** a skip link; visible `:focus-visible` everywhere; `scroll-margin-top` under the fixed header; a pause control on the autoplay reel; a still image for the reel under reduced motion; `width`/`height` on every image and `priority` only on the hero; the filter state in the URL; `text-wrap: balance` on headings; fix the clipped "Let's talk" button.

## 6. The real blocker: content

None of this can ship without real work. We need, from Nitin:

1. **A showreel** (30–60 s, MP4, at least 1080p) or the raw clips to cut one from.
2. **6–8 flagship projects**, each with the client, year, role, 1–3 lines of brief, a cover, and 4–12 images or clips. Good candidates from the CV: FYNXT product explainers, FYNXT expo booth, a Chennai Super Kings / Vision11 campaign, a Qatar Airways or Turkish Airlines piece, a Credo Planters 3D product film, and an Alone FX identity.
3. *(Optional)* a CV PDF to send when someone asks. It isn't linked from the site.
4. **Permission**: which client names and logos can be shown publicly.

## 7. Build order

1. **Content model + /work/[project] template.** Build it with one real project to prove the template.
2. **/work index** with URL filters and the shared project card.
3. **Home rebuild**: reel hero, selected work, client strip, about teaser, contact.
4. **/about**: move the portrait, experience and tools here.
5. **Header/footer/contact**: the new nav and copy email.
6. **Polish pass**: motion, reduced motion, mobile, accessibility, metadata, OG images, sitemap.

Steps 1–2 can begin the moment one project's assets exist.
