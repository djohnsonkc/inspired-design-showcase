# Hand-off: Swiss theme

Concept: every part has a coordinate. One 12 column grid (8 at tablet, 4 at phone) set with subgrid all the way down, numbered sections and item coordinates (3.5, 5.6, 9.3), a pinned index, and a "Show the grid" switch that draws the construction columns over the page so readers can check every edge.

## Decisions traced to the brief

- "The grid is not decoration ... it holds at every width": every block is placed on the page's own columns through nested CSS subgrid, including the two tables (grid laid, with explicit table roles to keep semantics). The grid recomposes to 8 and 4 columns rather than shrinking.
- "A grid that is announced but not actually followed" must not happen: the signature moment is the overlay that lets the reader audit it.
- "Find any part of it in a glance" and "find the evidence table and install command within five seconds": the index of all ten sections is in the first screen at every width and stays pinned at 1100px and wider, with the current section marked.
- "Precise but not cold": barely warm paper, one construction blue that only ever marks structure (section numbers, current position, focus, overlay).
- "Not a pastiche of a period poster": no signal red, no Helvetica dependency; a present day system grotesque.
- Copy button on the install command: the brief lists "copy the install command" as a task. Its labels ("Copy command", "Copied", the failure line) mirror the composer's states and are the only UI words not in the manifesto.

## Quality gate

Foundation
- Purpose: Pass. Title, tagline, line and the full index are in the first screen at 390, 768 and 1280 (screenshots `*-first.png`). Evidence and Install are one click from the index.
- Hierarchy: Pass. Rendered at 320, 390, 768, 1280, 1920; levels read as title, section number and heading, claim, body, coordinate label.
- Composition: Pass. Overlay screenshots at 390, 768 and 1280 with the grid on: headings, bodies, table columns, steps and composer land on column lines. One known near-coincidence: the overlay's own column number "1" sits on the opening coordinate "1" at the top left while the grid is on.
- Affordance: Pass. Links underlined, buttons boxed; primary and secondary buttons are styled consistently; the "Current" label on Swiss is a bordered text tag inside its link, not a button.
- Workflow: Pass. Composer checked in Chromium by script: empty, partly filled ("Still to pick: an audience, an ambition."), filled (exact template text), copied ("Copied" for 2s then "Copy brief", clipboard contents verified), copy failed (clipboard removed: message shown and brief text selected), reset ("Start over" returns to empty). Opening at `#evidence` lands the section at 16px from the top with the index marking section 5. Install copy button not separately scripted.
- Accessibility: Needs work (partly verified). Keyboard pass done: skip link, grid toggle (Enter toggles `aria-pressed`), index, theme links, radios (arrow keys and Space), Start over, links, Copy command, then the switcher button; visible 3px blue focus ring. Reduced motion verified with the preference on (overlay appears instantly, no smooth scroll). Ten ids each appear exactly once. Contrast computed from tokens, not measured by a tool: ink-2 on paper about 7:1, blue on paper about 6:1, white on blue about 6.5:1. Targets 44px tall for buttons, options and index links. Not run: an automated checker (none installed; only Playwright was permitted), a screen reader, 200% text zoom, forced colors.
- Responsiveness: Pass. No horizontal overflow at 320, 390, 768, 1280, 1920 (scrollWidth checked). Narrow layouts recompose: index as two short columns, evidence rows become labelled stacks, steps a single run, composer output below the choices. Touch devices not tested.
- Content: Pass. All ten sections, seven principles, six steps, three-level table, six evidence rows with commits and dates, eight theme links, composer options and template, both install routes with command and links, five questions and the footer, compared by eye against `content/manifesto.md`. Nothing added beyond control labels and section paraphrases ("Index", "Credits and license"). No em dashes in any file (grep).
- Engineering: Pass. Static HTML, CSS and JS, no dependencies; switcher files included unchanged with `data-theme="swiss"` and tinted only through its three properties (no tint warning in the console). Zero requests outside the local server in every scripted run.

Identity
- System fidelity: Pass for the switcher (unchanged, bottom-left, 136px clear under the footer). Not applicable otherwise (Creative freedom).
- Distinctiveness: Pass. Tell scan on the build: numbered markers are the content's own sequence and the navigation; hairline rules and zero radius serve the measured sheet; monospace only for commands, the brief and commit hashes; no cards, gradients, fade-up reveals, arrows or middle dots. System UI font is a default, kept and justified in the plan.

Polish
- Craft: Pass with notes. Overlay draws in a 25ms stagger (mid-draw screenshot), output crossfades, index marker slides, buttons transition color; all off under reduced motion. Balanced headings via `text-wrap: balance`. Curly quotes used in the principle 5 quote.

Verified: Chromium (Playwright 1.66.0) on Windows, served from the site root with a local static server: screenshots at 320, 390, 768, 1280, 1920 with and without the grid overlay, a reduced-motion run, a scripted keyboard pass, all six composer states, hash landing, network capture, overflow measurement.

Not verified: Firefox and Safari (subgrid and `:has()` are supported there in current versions, but not rendered here); fonts on macOS, iOS, Android and Linux (the page uses system-ui, so each platform shows its own UI font; only Segoe UI was rendered); screen reader output; automated accessibility checker; 200% text resize; forced colors; touch; performance on a throttled profile.

Assumptions
- No font download was permitted, so no face is bundled; identity rests on grid and scale.
- Light appearance only, by plan.
- Dimension positions in the this-theme card are the plan's, which match the brief.

Suggestions beyond the deliverable
- Run axe and a screen reader pass on the published page.
- Consider remembering the grid switch per visit, if readers ask for it.
