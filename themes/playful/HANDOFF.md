# Hand-off: Playful theme

Built unattended with the inspired-design skill from `themes/playful/BRIEF.md` and `content/manifesto.md`. Plan: `PLAN.md`.

## Decisions traced to the brief

- Concept: the rubber stamp desk. Composer options are stamps that press their ink onto a brief slip. It comes from the most important job (try the composer) and the word "brief" itself.
- The composer is moved to sit directly after the opening (reordering is allowed), and the hero's one action, "Write a brief", jumps to it. On a 1280 by 900 screen the composer's first choices show on the first screen.
- Signature moment: the stamp press on each choice, and the chosen words printed onto the slip in that group's ink. Reduced motion keeps the ink and words and drops the movement.
- Palette: blotting paper green desk, ink blue text, three inks with one meaning each (blue for audience and actions, plum for feel, marigold for ambition).
- Type: system stacks only, a rounded heavy stack for stamped words, system sans for reading, monospace only for text to paste. No web fonts, so no network requests and nothing to license.
- Light theme only, as the paper concept is a light material and the brief asks for none other. Switcher tinted ink blue, paper text, marigold accent (accepted by its runtime check).

## Borrowed from references

None. The brief names no inspiration, and none was consulted.

## Assumptions

- Small interface labels not in the manifesto were needed for controls: "Skip to Write a brief" (skip link), "Copy command" with "Copied" and "Could not copy. Select the command and copy it yourself." on the install command, and "Current" as the marker on the Playful item (the same word the switcher uses). The reset announcement reuses the manifesto's empty-state sentence.
- The condensed instructions link is shown with the file name `DESIGN-INSTRUCTIONS.md` as its text.
- The this-theme card's commit line reads 21b69f7 as the manifesto fixes it.
- The questions are disclosures (`details`), with the first open; all text is in the DOM for screen readers and find in page.

## Suggestions beyond the deliverable

- Run an automated accessibility checker (axe or similar) and a screen reader pass; neither was available here.

## Quality gate

Foundation
- Purpose: Pass. The title, tagline, line and "Write a brief" show at once at 320, 768 and 1280; at 1280 the composer's first options also show (screenshots).
- Hierarchy: Pass. Blurred view of the 1280 first screen reads title, then the action, then the composer heading (screenshot judgment).
- Composition: Pass. One content column with shared edges; two columns only for composer plus slip and the two install routes; recomposed to one column under 880px (screenshots at 320, 768, 1280, 1920).
- Affordance: Pass. Stamps have dashed borders at rest, solid ink when chosen; links are underlined; one primary button style used for "Write a brief" and "Copy brief". Informational marks (Current, recommended, ambition tags) are not buttons.
- Workflow: Pass. Scripted in Chromium: empty state text and disabled copy; partial "Still to pick: a feel, an ambition."; filled brief matches the manifesto's example exactly; copy writes the brief to the clipboard (Windows returns it with CRLF line ends), button reads "Copied" then "Copy brief" after about two seconds, status announces "Copied"; with the clipboard stubbed to fail, the error message shows, the brief text is selected and the message goes to the status region; "Start over" clears all three and returns to empty with copy disabled.
- Accessibility: Pass with gaps noted. Keyboard pass: Tab order is skip link, "Write a brief", the three radio groups (arrows change choice), the brief, the buttons, then the links; a brief was composed by keyboard alone. Focus ring visible on stamps and links (screenshot at 320). Contrast computed for text and boundaries: body and intro 7.3:1, primary button 7.8:1, link titles 7.7:1, stamp and card borders 5.1 to 6.1:1, disabled button text 5.1:1. Targets 44px or taller. Ten ids each appear once; `#evidence` and `#install` land at the top (16px), `#footer` lands at the end of the page. Reduced motion: with the preference on, the hero and press animations compute to none and the composer still works. Not verified: screen reader output, an automated checker, 200% text zoom by test (layout uses relative units and wraps, but this was not rendered), forced colors.
- Responsiveness: Pass. Zero horizontal overflow at 320, 768, 1280 and 1920. Evidence table restacks as labeled rows at 320 (screenshot). 112px clear space below the footer, so the switcher never covers final content (screenshot at 320).
- Content: Pass. Every manifesto section, list item, table row, command and link is present; this-theme card filled from the brief and plan; Playful marked current. No added claims. Labels added are listed under Assumptions. No em dashes in any page file (checked by search).
- Engineering: Pass. Static HTML, CSS and JS, no dependencies, switcher files untouched and included with `data-theme="playful"`. Zero requests outside the local server across all runs.

Identity
- System fidelity: Pass. The switcher is used as its contract says and tinted only through its three properties; its runtime check accepted the tint.
- Distinctiveness: Pass. Tell scan on the build: no cream and terracotta, no gradient, no fade-up on scroll, no hover lift on cards, no arrows on links, no emoji. Kept with reasons: index cards for principles (a stack on a desk, tilted, not identical tiles), numbering on the six steps and rounds (real sequences) and on the principles (the source numbers them), a rounded heavy display stack and monospace output (stamp voice; text to paste).

Polish
- Craft: Needs work, minor. The hero illustration leaves empty space to its left at 1280; the opening's tagline wraps to two lines with loose leading. Curly quotes used in the principle 5 quotation. Motion verified by computed style and still screenshots only; how the press feels in real time was not watched.

Verified: renders at 320, 768, 1280 and 1920 in Chromium (Playwright 1.66.0) on Windows, served from the build root; composer states, clipboard success and failure, keyboard pass, hash arrival, reduced-motion computed styles, overflow, network requests, contrast by computation.

Not verified: screen reader, automated accessibility checker, text resize to 200%, forced colors, touch devices, Safari and Firefox, the rounded font stack on macOS and Linux (rendered only with Windows fallbacks, where Bahnschrift is used), live feel of the animation.

System gaps: none.
