# The agent lens (deferred)

Decision (v2 decision log, agent): v1 ships the opaque orb only. The lens is the reference's second look: over text the orb turns translucent pink-orange and the text shows through it, magnified (reference screenshot 3). This file is the build path for a later run. Nothing here is implemented.

## What the lens must do

1. The orb sits over a text block and turns translucent: the orange body fades to about 35% opacity, a pink-orange rim stays, the eyes stay opaque.
2. The text under the orb appears inside it, scaled about 1.6x, centred on the orb.
3. The orb leaves the text and returns to the opaque look.

## Build path

1. **State.** Add a `data-lens` attribute on the orb (`.orb` in `src/components/agent/Orb.module.css`). `controller.ts` sets it when the orb's centre is over an element with `data-agent-lens` (text blocks: the lede paragraphs, the contact heading, work titles). Test with `document.elementFromPoint` on the orb centre, throttled to one check per travel end.
2. **Look.** The body is drawn by `src/components/agent/orb-shader.ts`. Add a `uLens` uniform that eases to 1 and lowers the body's alpha to about 0.35, keeping the rim and the gloss. The eyes are separate elements and stay opaque.
3. **The magnified text.** Two options, in order of preference:
   - **Option A, backdrop-filter (no DOM copy).** Give `.ball` `backdrop-filter: blur(0) saturate(1.2)` plus a second layer with `backdrop-filter: url(#lens)` and an SVG `feDisplacementMap` that bulges the backdrop. One SVG filter in the layout. Cost: the filter is GPU-heavy on large areas; Safari support for `url()` in `backdrop-filter` is weak. Test both before choosing.
   - **Option B, cloned text.** A fixed `<div>` clipped to the orb circle (`clip-path: circle()`), holding a copy of the text block's inner HTML, scaled 1.6x and translated so the orb centre lines up with the pointer. Update the copy on each travel end. Cost: a DOM copy per text block; images and canvas are not copied.
4. **Gate.** The lens is motion-neutral: it can stay on under reduced motion. It turns off with the orb on touch devices.
5. **Verify.** Side by side with reference screenshot 3: translucent body, magnified text, eyes opaque.

## Why it was deferred

It is the most complex part of the reference: it needs a second rendering of content under the orb, and the simplest route (backdrop-filter with an SVG displacement filter) has weak browser support. v1 proves the orb, the hold trigger and the lines first.
