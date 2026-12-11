# Hand-off: Retro theme

Skill step 6. Concept: a thumb-indexed operating manual (see `PLAN.md`). Mode Create, policy Creative freedom; the shared switcher used under Strict as its contract says.

## Decisions traced to the brief

- "Numbered procedures, specifications and reference tables": ten numbered sections in a margin column, principles and questions as numbered clauses (3.1 to 3.7, 9.1 to 9.5, numbered as in the source), the six steps as a joined procedure, the this-theme card, ambition levels and benchmark rounds as ruled specification tables.
- "Kept beside the machine and actually followed": the thumb index on the right edge (1024px and wider) tracks the section being read and jumps to any section; the contents list in the first screen does the same at every width. Install is two clicks from the first screen, and the command has its own copy button.
- "Nostalgic but not kitsch", "no fake aging": print cues are structural only: one spot ink plus black on a neutral paper, a halftone screen band, double chapter rules, screen-tint table headers, one caution box. No distressing, no typewriter face, no stains.
- Density high, motion low: tables carry the specifics; the only motion is the current tab sliding out (220ms), plus color feedback on hover.

## Quality gate

Foundation
- Purpose: Pass. First screen at 1280 and 320 shows the title, tagline, line and a numbered contents list with Install in it (screenshots `1280-top`, `320-top`).
- Hierarchy: Pass. Squint read on 1280: title block, contents, then the section number and heading. Three heading levels, distinct.
- Composition: Pass. Two shared edges (margin column, text column) in every section; recomposed under 720px (numbers fold beside the heading, tables become stacked records) and under 960px (composer stacks).
- Affordance: Pass. Links are underlined spot blue; buttons are bordered blocks; both copy buttons share one primary style; informational tables and the caution box do not look clickable.
- Workflow: Pass. Composer states checked in the browser: empty message and disabled button; partly filled "Still to pick: an audience, an ambition."; filled brief matches the manifesto template exactly; with clipboard permission, "Copied" for two seconds then back to "Copy brief", and the clipboard held the brief; without permission, "Could not copy. Select the brief and copy it yourself." with the brief selected; Start over returns to the empty state. Install command copied to the clipboard. Hash arrival checked for `#opening`, `#evidence`, `#try-it`, `#install`, `#footer` at 1280 and 320 in fresh pages: each lands at the top (8px margin) except `#footer` at 1280, which is at the end of the page and cannot scroll higher.
- Accessibility: Pass, with limits. axe-core 4 at 1280 with the label-in-name rule enabled: no violations. Keyboard pass: skip link, contents, then section content; the thumb index comes last in tab order, and each tab's name starts with its visible number ("1 Inspired Design"). Visible focus ring on every control (screenshot of focus). Targets 44px for radios, buttons and contents links. Copy results announced through `role="status"`; composer output is `aria-live="polite"`. Contrast chosen from computed ratios, not measured per pixel beyond axe. Screen reader not tested. 200% text resize not tested directly; 320px reflow passes.
- Responsiveness: Pass. No horizontal overflow at 320, 768, 1280, 1920 (scrollWidth equals clientWidth). Clear space under the last content for the switcher at 320 (screenshot `320-end`). Light theme only, by decision.
- Content: Pass. Every manifesto section, list item, table row, command and link is present, ten ids each exactly once (checked in the browser). Added UI words, needed for function: "Skip to content", "Contents", "Copy command", "Copied", the command copy failure line, section numbers, "Colophon" as the footer heading (a paraphrase), and "Current" on the Retro row.
- Engineering: Pass. Static HTML, CSS and JS, no build step. No requests outside the site (logged every request at four widths). Switcher files untouched; tinted through its three properties only, no warning logged.

Identity
- System fidelity: Pass. Switcher included as `switcher/README.md` shows, with `data-theme="retro"`, nothing else added for it.
- Distinctiveness: Pass. Signature moment is the thumb index, from the subject (printed manuals' edge tabs), responsive to reading. Tell scan on the build: numbered markers mark real sequences and section numbers; monospace only for commands, hashes and the pasted brief; tracked caps only in table headers, the contents label and the caution label; no cards, gradients, shadows or fade-up reveals; hairline rules carry table rows. Habit flag: the serif, grotesque and mono trio is a common pattern of this skill's output; kept because each maps to a manual role.

Polish
- Craft: Pass, with one note. Curly quotes and apostrophes used; tabular numerals; balanced heading wraps. Note: at 320px the 8.1 heading wraps as "The full / skill (recommended)" because of balanced wrapping; readable, left as is.
- Motion: Pass for reduced motion (with `reducedMotion: reduce`, transition duration on the tabs computed as 0s, smooth scrolling off). The tab slide itself was observed in still screenshots only, so its animation smoothness is Not verified.

Verified: renders at 320, 768, 1280, 1920 in Chromium via a local static server from the build root; axe-core run; keyboard tab order; composer and copy states; clipboard contents; hash arrival; reduced-motion computed styles; overflow; external requests.
Not verified: screen readers; Firefox and Safari; touch devices; forced colors mode; 200% browser text zoom; font fallback rendering with the bundled fonts blocked; throttled loading and layout shift.
Assumptions: light only (ink on paper is the concept); the thumb index is hidden under 1024px, where the contents list carries navigation; Adobe credited as author of the Source fonts (see `assets/LICENSES.md`).
Suggestions beyond the deliverable: a print stylesheet pass so the page prints as a real manual.
