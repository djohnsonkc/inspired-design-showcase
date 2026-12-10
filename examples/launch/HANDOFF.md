# Hand-off: Tessel Arc launch page

Built: `index.html`, `assets/styles.css`, `assets/app.js`, with media in `assets/img/` and one font in `assets/fonts/`. Plain HTML, CSS and JavaScript, no build step, no runtime network requests. Plan: `PLAN.md`.

## Decisions traced to the brief
- **Concept: the room going quiet.** The brief's "one thing" is the feeling of silence arriving. Noise is shown as many restless lines, silence as one still line. Chosen over "Chalk" (material) and "Thirty-eight hours" (time); see PLAN.md.
- **Signature moment (Showpiece):** on first load, a band of grey lines under the headline settles into one ink hairline in about 2.4 s (0.9 s on a return visit in the same session). Moving a pointer over it stirs the lines; they settle again. It becomes the divider between the headline and the price. Nothing waits on it.
- **Second moment, which also shows the product's main feature:** "Turn the room down". The supplied sound-wave clip stands for the room. A three-way control (Off, Transparency, Noise cancelling) fades it: Transparency veils it and slows it, Noise cancelling fades it to plain chalk with one line left. The page says it is an illustration, not a measurement. At wide sizes the control sits on the room so people see the change as they make it.
- **First screen:** name, tagline, photo, $349, Pre-order, ship date and the "fictional product, design example" line all fit in the first screen at 390x844 and 1280x800 (screenshots). The header keeps "Pre-order $349" in view while scrolling.
- **All specs in one place:** one table under "Specifications" (12 rows, every fact from the brief). The header links to it at every width.
- **Pre-order:** checkout is out of scope, so the button opens a modal that says so: nothing ordered, no payment taken. It shows the order summary. No fake success.
- **Honest copy:** only the brief's facts. No superlatives, ratings or testimonials. Captions describe only what the photos show. Fictional status is stated in the hero, the pre-order panel, the dialog and the footer.
- **Look:** monochrome taken from the Chalk finish (chalk, paper, ink, graphite, mist). Product photos are multiplied onto the chalk so the studio sweep disappears: the product sits on the page. The only saturated color comes from the people and books photos.
- **Type:** Bricolage Grotesque, one variable font (OFL, self-hosted, 116 KB WOFF2, preloaded, `font-display: swap`). Display text is light and narrow (width 75 to 80%), so it is "bold but not loud". Body text uses optical sizing. All numbers use tabular figures. Fallbacks: Arial Narrow, Roboto Condensed or Helvetica Neue for display, so headlines stay narrow; Arial or Roboto with size-adjust for body.
- **Theme:** light only. Every photo is a white studio shot and the brief has one finish. Recorded in the plan.
- **Ambition:** Showpiece, as stated in the brief.

## Borrowed from references
None. The brief gave no references, so nothing was borrowed.

## Changes from the plan
- The noise cancelling control moved onto the room at 900 px and wider. Below the room, it sat outside the viewport while the room changed.
- The hero uses a tighter crop of the three-quarter photo (`hero-three-quarter-crop-*`), because the original left the product small.
- `in-use-portrait-woman.jpg` is not used. With it, the noise cancelling section had a photo with no job, and comfort already shows two people. Its derived files were removed; the original stays in `assets/photos/`.
- On narrow screens the comfort section shows one portrait, not two, to keep the pacing.

## Assumptions
- "Pre-order" leads to a pre-order panel at the end and an honest dialog. A real launch would swap the dialog for checkout.
- Captions such as "the slider lengthens the band" and "the cups fold in to fit the case" describe what the photos show. The brief does not state them.
- The original photos in `assets/photos/` stay as supplied. The page loads only the resized copies in `assets/img/`.

## Suggestions beyond the deliverable
- Captions or a transcript are not needed because the clip has no audio. If a sound demo is added later, it needs a visible control and must never autoplay.
- A real checkout, stock or ship-date notices, and more finishes would each need their own states.

## Quality gate
- Purpose: Pass. Product, price, Pre-order and ship date are in the first screen at 390x844 and 1280x800 (screenshots).
- Hierarchy: Pass. Squint read on the renders: headline, product photo, then price and button.
- Composition: Pass. 12-column grid with shared edges. The room clip is the one deliberate full-bleed break. Pacing alternates dense and quiet sections (full-page renders at both widths).
- Affordance: Pass. One button style (ink pill) for every pre-order action. Angle buttons show a pressed state with a border and white fill, plus `aria-pressed`. The mode control uses native radios.
- Workflow: Pass. Angle switching, all three modes, Pause/Play and the dialog were exercised in Playwright at 390 and 1280. In the dialog, focus moves in, Escape closes it and focus returns to the button.
- Accessibility: Pass for the automated and keyboard checks below. axe (WCAG 2.0 to 2.2 A/AA tags plus best practice) found 0 violations at 390 and 1280, with and without reduced motion. Keyboard pass: every control is reachable in a logical order with a visible 2 px outline. The skip link works. Alt text is written for each image; thumbnails in the angle buttons and the pre-order photo use `alt=""` because the text next to them names them. The clip is `aria-hidden` and is described by the visible mode text. The clip runs longer than 5 s and has a visible Pause button. Screen reader not tested. Contrast was checked by axe, not measured by hand. Tab inside the modal moves to the browser's own controls (native `<dialog>` behavior), not to the page behind.
- Responsiveness: Pass. No horizontal scroll at 320, 390, 640 (1280 at 200% zoom) or 1280 px, or with JavaScript off. Narrow layouts are recomposed: the photo sits between headline and price, the angle list becomes a row of five thumbnails, specs stack.
- Content: Pass. Only the brief's facts, and the fictional status is stated four times.
- Engineering: Pass. No console errors. No requests outside the page's own origin in any run. First view at 390 px: 12 requests, about 139 KB, CLS 0 (local, unthrottled).
- Distinctiveness: Pass. The signature line comes from the subject, responds to use and is still under reduced motion. Tell scan: no gradients, glass, card grid, eyebrows, scroll reveals or arrows. One Reflex tell remains, with a reason: a mostly white minimal page, justified by the Chalk finish and carried by the line and the room control.
- Craft: Pass. Non-breaking spaces between values and units, tabular figures, balanced headings. Transitions name their properties.

## Verified
- Rendered with Playwright Chromium at 390x844 and 1280x800, both with and without reduced motion, and judged from the screenshots. Full-page and per-section renders.
- Reduced motion: the line is drawn still at once, the clip does not autoplay (poster plus "Play the room"), and modes crossfade without movement. All content is present.
- Media failure: with video and images blocked, a note says the clip could not play and the modes still work. Images reserve their space, so there is no layout shift.
- No JavaScript: all five views show as a swipeable strip, and the mode control is hidden.
- Font fallback: rendered with the web font blocked (Windows, Arial Narrow display fallback).

## Not verified
- Safari, Firefox, iOS and Android rendering. macOS and Android font fallbacks.
- Performance on a throttled mid-range phone profile. Only local, unthrottled timings were measured.
- Screen reader output and touch interaction on a real device. Pointer "stir" on touch screens was not tested.
- The `save-data` path (no autoplay) was not simulated.
