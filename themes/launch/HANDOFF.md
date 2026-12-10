# Hand-off: Launch theme

Built: `themes/launch/index.html` with `assets/launch.css`, `assets/launch.js`, `assets/fonts/archivo-variable-latin.woff2` (90 KB) and `assets/LICENSES.md`. Plan: `PLAN.md`. Unattended build: every decision that would have gone to the person was made and recorded in the plan.

## Decisions traced to the brief

- **Concept: the step.** The tagline is built as a section drawing. "Grounded in UX." stands on the ground line, a riser climbs exactly one storey (the height of that line), and "Elevated by design intelligence." stands on the level above. This answers "felt, not only read". Runner-up: the brief becoming the page (rejected because it delays the ten-second answer). Third: dismantling a generic template (rejected because it puts a template on the first screen).
- **First screen** gives the name, the one-sentence description, the step, and two actions: "See the examples" (examples index, primary) and "Install the skill". That serves the ten-second criterion and the main job.
- **Sequence:** story (introduction to ambition) at low density, then method (modes, design systems, quality), then the destination (examples and the comparison, on the dark "ground"), then complete reference (installation, compatibility, about these themes, credits). Examples moved ahead of installation because leading people to them is the main job.
- **Type carries the concept:** one variable family, Archivo. Grounded text is heavy and wide (wdth 125); elevated text is light and condensed (wdth 62).
- **Color:** mineral "air", moss-earth "ground", one survey-orange datum color for elevation marks and progress.
- **Motion:** two places only. A 1.1 s entrance draws the ground, climbs the riser and lifts the elevated line. It plays once per session and is skipped on fragment arrival and with reduced motion. The six-step stair in "How it works" fills its treads as the reader scrolls (native scroll-driven animation; static where unsupported). No per-section reveals.
- **Theme:** one light appearance with fixed dark bands. A dark mode would invert the ground and air idea.
- **Switcher:** a disclosure ("Theme: Launch") as the first control after the skip link. With JS off, the five links show inline.

## Borrowed from references

None were supplied, so nothing was borrowed.

## Assumptions

- All headings are kept as given in the content file. Small additions are navigation only: "See the examples", "Install the skill", "Open the examples index" and a header "Examples" link. All point to content and paths the content file already names. "Launch (current)" in the switcher marks the current theme.
- Each "All examples" link, and the header link, points to the examples index `../../examples/`.
- The Archivo fallback is Arial or Helvetica with metric overrides. Without the web font, the wide and condensed contrast in the step is lost, but layout holds (rendered and checked).

## Suggestions beyond the deliverable

- `ABOUT.md` could point readers to what to notice: the stepped tagline, the stair and the ground bands.
- If other themes adopt shared view-transition names later, the hero name could morph across themes. Nothing here depends on it.

## Quality gate

- Purpose: **Pass.** At 390x844 and 1280x800 the first screen shows the name, the description and the step. At 1280 the primary action is also above the fold; at 390 "See the examples" is above the fold. (Screenshots.)
- Hierarchy: **Pass.** The squint order at 1280 is: the step, then the name and lead, then the orange primary action. Section headings stand on rules at a consistent level.
- Composition: **Pass.** One left edge and one max width throughout. The pace changes where the content changes: open story, a denser method pair, the dark destination, then reference. An earlier two-column install grid left a large hole, so it was changed to one column.
- Affordance: **Pass.** Buttons are bordered or filled, links are underlined or appear as large rows on ground, and the copy buttons are consistent. Informational status marks are not styled as controls.
- Workflow: **Pass.** The switcher opens, closes with Escape (focus returns to the button), closes on an outside click or when focus leaves, does nothing for the current theme, stores the chosen id, and navigates with the section in view (checked with real mouse input: from Quality it went to `../systems/#quality`). Copy success ("Copied", announced) and failure (text selected, Ctrl+C or Command+C instruction) were both exercised. With storage blocked, the switch still navigated, and the page raised no script errors of its own. Chromium reported one "Transition was skipped" rejection from the cross-document view transition when navigating to a missing page in the test.
- Accessibility: **Pass** for what was checked. axe (wcag2a, 2aa, 21a, 21aa, 22aa, best-practice) found 0 violations at 1280 and at 390, and 0 with the menu open. Keyboard order: skip link, then the switcher button, then the theme links. Every text pair was checked by calculation: ink 14.7:1, secondary 6.7:1, datum on air 5.3:1, text on ground 11.7:1 and 6.9:1, datum on ground 5.3:1. Targets are 44 px in the header and 36 to 48 px elsewhere. Screen reader not tested. 200% text-only zoom not tested; 390 px reflow was tested.
- Responsiveness: **Pass.** No horizontal scroll at 390 or 1280 (scrollWidth equals viewport) in both motion settings, and with the web font blocked. Step type was measured at 320, 360, 390, 600, 800, 896, 1000, 1280 and 1600 px with no overflow. Code blocks scroll inside themselves and are keyboard focusable.
- Content: **Pass.** All 13 section ids are present once, and every list item, table row, command and link from `site-content.md` appears. No added claims. Commands are reproduced exactly; copy was checked against the clipboard for the CLI command.
- Engineering: **Pass.** No build step. No runtime requests outside the page's own folder (Playwright request log empty at both widths). Works with JS off (rendered).
- System fidelity: not applicable (Creative freedom).
- Distinctiveness: **Pass.** Reflex tells with reasons: three equal columns for the three disciplines (the content says they are equal and interdependent; drawn as bays under one beam, no icons); numbered steps (a real sequence); orange on dark ground (the base is light; dark is used for the destination and the end only). No fade-up reveals, eyebrows, gradient text or cards.
- Craft: **Pass.** Curly quotes, balanced headings, tabular figures in tables and datum labels, and only `transform` and `opacity` animated. Transitions list their properties.

## Verified

Playwright with Chromium (headless shell 147) on a local static server:
- Screenshots at 390 and 1280, with and without reduced motion, by full page and by section.
- Entrance frames at 450 ms and 900 ms, and once per session (reload skips it).
- Fragment arrival at both motion settings: the section lands 72 px from the top, under the sticky header, at once.
- Keyboard pass of the switcher.
- axe.
- Theme switch with section kept, and the current-theme no-op.
- Copy success and failure.
- Storage blocked.
- JS off.
- Web font blocked.
- Overflow measurement.

## Not verified

- Screen reader output.
- Safari, Firefox and real phones.
- 200% text-only resize.
- Throttled loading and long-task measurement.
- The scroll-linked stair mid-animation (only its start and end states were seen).
- Cross-document view transitions between themes (the other themes are not in this folder).
- Platform fallback fonts other than the one Chromium resolved.
