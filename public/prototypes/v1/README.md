# v1 · final prototype

The chosen direction, in one self-contained folder. Open `index.html` (served at `/prototypes/v1/index.html`).

| Page | Built from | Changes |
|---|---|---|
| `index.html` (home) | the earlier D home (full-screen showreel) | Every section is now a full-screen sheet. The About + Experience section is removed (it has its own page). Contact is a light sheet instead of the dark bookend. "About" in the header goes to `about.html`. |
| `about.html` | `d-about.html`, Persimmon theme | Paths only; headline step trimmed so the first sheet fits one screen. |
| `work.html` | `d-work.html`, Persimmon theme | Paths only. Proof sheet, contents, craft sheets, Stills/Motion, rail, viewer and deep links (`?d=05`, `?c=flyer`) unchanged. |

Shared: `v1.css` (tokens, header, sheets, contact), `v1.js` (contact sheet, nav, Lenis smooth scroll, stacked sheets), `shared.js` / `shared.css` (placeholder content and plate art), `tool-icons.js` (brand icons for the about page toolkit; CC0 sources noted in the file).

**The slide.** On screens wider than 860px each sheet pins at its bottom edge for one screen of scroll while the next sheet rises over it. The covered sheet eases back to 95.5% and up 2vh under a 22% ink shade, scrubbed to the scroll (0.6s catch-up) on top of Lenis smoothing (lerp .11). Sheets taller than the screen (work's craft galleries) scroll normally, then pin. On phones and with reduced motion, sheets simply stack.

Not here: the theme switcher, round-1 themes and the round-2 systems (`systems.html`). Those were for discussion only.
