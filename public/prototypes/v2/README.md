# v2 · type and content pass

v1 (`../v1/`) is the locked layout and motion. v2 keeps both and adds one type system, clear colour roles, and tighter wording. Open `index.html`, served at `/prototypes/v2/index.html`.

What changed and why is in **[TYPE.md](TYPE.md)**:

- the type scale
- colour roles and contrast
- the eyebrow rule, with a before/after table
- one name per thing (disciplines and formats)
- layout fixes that came with the type
- spellings to confirm

| Page | Built from |
|---|---|
| `index.html` (home) | v1 home: reel, brands, selected work, disciplines, archive, contact |
| `about.html` | v1 about: profile, career, toolkit (with brand icons), contact. The studio sheet is commented out. |
| `work.html` | v1 work: proof sheet, contents, one sheet per discipline, viewer, deep links (`?d=05`, `?c=flyer`) |

Shared files:

- `v2.css`: tokens (type scale, colour roles), header, sheets, contact.
- `v2.js`: contact sheet, nav, Lenis smooth scroll, stacked sheets.
- `shared.js` / `shared.css`: placeholder content and plate art.
- `tool-icons.js`: toolkit brand icons.

**The slide** is unchanged from v1. Above 860px wide, each sheet pins for one screen of scroll while the next one rises over it. The covered sheet eases back to 95.5% under a 22% ink shade. On phones, and with reduced motion, sheets simply stack.

Not yet done: the loading screen, and the binary portrait's hover response. They come next.
