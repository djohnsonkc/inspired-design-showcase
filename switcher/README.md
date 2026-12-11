# Theme switcher contract

One switcher, shared by all eight themes. Every theme includes these exact files, unchanged: `switcher.js` and `switcher.css`. A theme never copies, forks or restyles them.

Built once with the inspired-design skill at commit 21b69f7 (short process for a new component: brief, plan, tell scan, quality gate). The record is at the end of this file.

## Include it

In the page `<head>`, and at the end of `<body>`, with paths relative to the page:

```html
<!-- site root (cinematic theme) -->
<link rel="stylesheet" href="switcher/switcher.css">
<script src="switcher/switcher.js" data-theme="cinematic" defer></script>

<!-- themes/<id>/index.html -->
<link rel="stylesheet" href="../../switcher/switcher.css">
<script src="../../switcher/switcher.js" data-theme="<id>" defer></script>
```

`data-theme` is the theme id: `cinematic`, `swiss`, `brutalist`, `editorial`, `maximalist`, `retro`, `luxury` or `playful`.

The script adds one element, `<inspired-switcher>`, to the end of `<body>`. Do not add any other markup for it.

## What it does

- A button fixed at the bottom-left of the viewport, reading "Theme: <name>". Same place, size and type on every theme.
- The button opens a non-modal panel above it, listing all eight themes with a one-line brief each. The current theme is marked "Current" (and `aria-current="page"`); the theme visited before it is marked "Last visited".
- Escape closes the panel and returns focus to the button. A click outside, or moving focus into the page, also closes it. There is no focus trap and no single-key shortcut.
- Each theme has its own URL: the cinematic theme at the site root, the others at `themes/<id>/`.
- Switching keeps the reader's place. The switcher tracks, from scrolling only, the section that holds a line 35% down the viewport, and opens the new theme at `#<that section id>`. Focus moving to the switcher does not change it. Any other link on the page that points at a theme (for example in the eight-designers section) gets the same treatment.
- The last theme is remembered in `localStorage` only to mark it in the panel. The root always opens the cinematic theme.
- Thumbnails: when `THUMBNAILS` in `switcher.js` is true, each item shows `switcher/thumbs/<id>.jpg`, a first-screen screenshot, loaded only when the panel first opens. When false, the panel is text only.

## What a theme must do

1. Include the two files as above, unchanged.
2. Give each of the ten manifesto sections its fixed id, once, on the element that holds the section: `opening`, `this-theme`, `manifesto`, `how-it-works`, `evidence`, `eight-designers`, `try-it`, `install`, `questions`, `footer`.
3. Use normal document scrolling for those sections, so their position on the page reflects reading position. A scroll-driven story is fine; a page that never scrolls the document, or puts the sections in an inner scroll container, breaks the reader's place.
4. Let `#<id>` links land on each section when a page is opened with that hash.
5. Leave room at the bottom-left: keep at least 72px of clear space under the last content on the page at every width, so the button never hides content when the page is scrolled to the end. Do not place other fixed controls in the bottom-left 220 by 72px area.
6. Optionally tint it, and only through these three custom properties on `:root`:

   | Property | Use | Rule |
   | --- | --- | --- |
   | `--switcher-bg` | Button and panel background | Opaque |
   | `--switcher-text` | All switcher text | At least 4.5:1 against the background |
   | `--switcher-accent` | Focus ring and current marker | At least 3:1 against the background |

   The script checks these ratios at load. If any fails, or any color is not opaque, it uses the default tint (near-black, off-white, light blue) and logs a warning.

Everything else (position, size, shape, type, spacing, behavior) is fixed. The component renders in a shadow root, so theme CSS cannot reach it except through the three properties.

## What a theme must not do

- Style `inspired-switcher` or anything inside it.
- Add its own theme switcher, theme list or links that replace this one.
- Hide, move or cover the button.

## Record

### Short brief

- Who: every visitor to every theme, including keyboard, screen reader and phone users.
- Job: move between eight designs of the same content without losing their place.
- Feel: constant but not generic; present but not competing. It is the one element on the site no theme designer owns.
- Ambition: Quiet. Finish lives in states and detail.

### Plan

- Concept: a neutral instrument that stays put while everything around it changes. Its constancy is the point, so it is isolated in a shadow root and only tinted, never restyled.
- Pattern: a disclosure button with a non-modal navigation panel (`nav` landmark, list of real links), opening upward from the button for spatial continuity.
- States: closed, open, current item, last visited item, hover, focus, tint rejected, thumbnails on or off, reduced motion, forced colors, print (hidden).
- Type: the platform's system UI font at fixed sizes, so it reads as a browser-level control and never borrows a theme's voice.
- Color: three roles only (background, text, accent). Defaults: `#16161a`, `#f4f4f5`, `#9ecbff`.
- Motion: the panel fades and rises 8px over 180ms ease-out on open; the chevron turns. Under reduced motion, both are instant.
- Dimensions: visual richness low, motion minimal, dimensionality flat with a soft shadow for separation from any page, expression low, density medium, personality neutral, interaction standard.
- Tell scan: the pill shape and shadow are defaults; kept because the button must separate from eight unknown backgrounds and read as a floating control.

### Quality gate (on test pages, before the themes were built)

- Accessibility: Pass. Keyboard: Tab reaches the button, Enter opens, Tab moves into the list, Escape closes and returns focus. Button has `aria-expanded` and `aria-controls`; accessible name starts with its visible label. Targets at least 44px tall. Screen reader not tested.
- Workflow: Pass. Section kept across a switch (scrolled to `#evidence`, switched, landed on `#evidence`); focusing the button did not change it. Outside click closes.
- Responsiveness: Pass. No horizontal overflow at 320 with the panel open (screenshot).
- Identity: Pass. A test page with hostile global `button` rules did not change the switcher.
- Thumbnails: Pass. Generated from first-screen screenshots (1280 by 800, scaled to 288 by 180) after all eight themes were built, then switched on; the panel was rendered with them.
- Not verified: forced colors mode, touch devices, screen readers.
