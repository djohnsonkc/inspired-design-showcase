# Hand-off: Exhibit theme

Built with the inspired-design skill, Create mode, Creative freedom, Showpiece ambition. Unattended build: decisions the process would have confirmed with a person are recorded in `PLAN.md`.

## What was built

`themes/exhibit/index.html` with `assets/exhibit.css`, `assets/exhibit.js`, `assets/fonts/archivo-var.woff2` (plus `OFL.txt`) and `assets/LICENSES.md`. No build step, no runtime network requests.

The page is a hands-on science hall. Each idea of the skill is a room with an apparatus to operate (dark slab) beside a placard that says the same thing in words (white panel). A hall plan at the entrance, and a sticky bar with the switcher, a "You are in" readout and a "Plan" list, keep the visitor oriented. The exit wing holds the examples, the comparison, the themes and the credits.

## Decisions traced to the brief

- **Placard beside every apparatus**: the brief requires every idea shown through interaction to be available as plain text. Museums solve this with placards, so the requirement became part of the concept.
- **Interactions only where the content has a rule to operate**: philosophy (three disciplines, none excuses another), how it works (the process scales to the job), ambition (knob and word sorter), modes, design system policies, the ordered quality gate, and copy buttons. "What it is" and "Compatibility" are placards only, because a control there would be novelty ("interactions added for novelty" is ruled out).
- **Signature moment: the ambition knob.** Turning it changes how far the signature moment goes on a specimen page while the "Built: the same 5 parts" count never changes, which is the content's own sentence about ambition. Keyboard: arrow keys between detents. Reduced motion: the pointer jumps, the specimen changes without rings.
- **Orientation (exploratory but not disorienting)**: sticky "You are in" readout, the Plan disclosure with the current room marked (`aria-current="location"`), "Next room" links, wing colors always paired with wing names, and "tried" / "not tried" marks so visitors see where they have been.
- **First visit**: under the page name, a "How to visit" sign with two actions (start at the first control, or go straight to the examples). It sits above the fold at 390 px and 1280 px.
- **Type**: Archivo variable (OFL), width axis used for signage (expanded room signs, normal width placards, condensed room names on the plan). One 89 KB WOFF2 subset, preloaded, `font-display: swap`, metric-adjusted Arial fallback.
- **Light only**: a gallery-wall look is the identity; the contract does not require dark mode.
- **Content**: every section, list item, table row, command and link from `site-content.md` is present. Headings paraphrased in two places ("Judgment, not taste" for Design philosophy; "Entrance" framing for the introduction). Quotes and apostrophes typeset as curly quotes outside code. The word sorter's "playful" and "exploratory" are personality words from this page's brief, and the placard says so.

## Borrowed from references

None were supplied. Nothing borrowed.

## Assumptions

- Interactions illustrate only what the content says. Where the content gives only a phrase (for example "a short version for a component"), the depth meter shows a shorter process without claiming which steps run.
- The quality gate starts at "Not verified" for all three groups, since nothing has been checked yet.
- Tried marks persist for the browser session (`sessionStorage`), not across visits, so a return visit starts fresh. With storage blocked they last for the page view.
- The hall plan's entrance animation (rooms light in reading order, under 600 ms) runs once per session, never with a URL fragment, never under reduced motion.
- Choosing the current theme in the switcher does nothing except close the list.

## Suggestions beyond the deliverable

- A dark appearance could be added later as its own design (not an inversion) if the showcase wants one across themes.
- The specimen pages in Ambition and Modes are abstract on purpose; screenshots of the real examples could replace them once those pages exist, if the showcase wants the exhibit to point at real output.

## Quality gate

Foundation
- Purpose: Pass. Page name, promise, "How to visit" and its two actions are in the first screen at 390 and 1280 (screenshots `first-390`, `first-1280`, `s-*-introduction`).
- Hierarchy: Pass. One dominant page name, room signs at one size, the ambition room given full width as the centerpiece; checked in section screenshots at both widths.
- Composition: Pass. Apparatus and placard share top edges; one 1200 px column; rooms without a control use a single placard. The installation benches were rearranged after the first render left a large hole.
- Affordance: Pass. Controls are on dark slabs with the signal yellow for the selected state; informational panels (placards, readouts) have no button styling. The same action (copy) looks the same in all four places.
- Workflow: Pass. Switcher, Plan list, "Next room" links, fragment arrival, copy success and failure, storage blocked and JavaScript off all exercised in Playwright (53 automated checks passing).
- Accessibility: Pass for the automated and keyboard checks listed below; screen reader output Not verified (no screen reader run). Contrast of the palette computed (body text 15:1 on wall, 17.8:1 on placards; slab text 13.3:1; signal on slab 10.2:1; wing chips 5.1 to 7.8:1 with white text). Focus: visible outline on every control; a focus guard scrolls any control that would land under the sticky bar.
- Responsiveness: Pass. No horizontal scroll at 320, 390, 768 and 1280 (with the Plan list open), or at 640 with root text at 200%. Narrow layouts recompose: apparatus stacks above placard, knob above specimen, plan in two columns.
- Content: Pass. A script compared 189 fragments of `site-content.md` with the page text; the only differences are sentence-case capitals on the example doors and the comparison description. No claims added.
- Engineering: Pass. No dependencies at runtime; one self-hosted font. No page errors in any run.

Identity
- System fidelity: not applicable (Creative freedom); the switcher contract was followed and checked.
- Distinctiveness: Pass with stated reasons. Reflex tells kept on purpose: uppercase wing chips above each room heading (museum wing signage that names where you are, which the brief's orientation requirement asks for) and the "On the placard" label (marks the text equivalent of each control). Rejected: an overshooting easing on the knob (bounce tell) was replaced with a plain ease-out. Numbered markers appear only on real sequences (the six steps, the three gate groups).

Polish
- Craft: Pass. Curly quotes, balanced heading wraps, transitions listed by property, no `transition: all`. One known flake: an axe `target-size` finding appeared once on a 44 px word button while it sat under the sticky bar during the scan; it did not reproduce in four later runs.

## Verified

- Rendered in Chromium (Playwright) at 320, 390, 768 and 1280 px, with and without JavaScript, with reduced motion, and with storage blocked; screenshots of every section at 390 and 1280 and of every apparatus state at 1280 and 390 were inspected.
- axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice): no violations on fresh load at 390 and 1280, after operating every control, and with the Plan list open.
- Keyboard pass: skip link first, theme switcher button second (name "Theme: Exhibit"); Enter opens, Tab enters the list, Escape closes and returns focus; every apparatus operated by keyboard (Space on switches, arrow keys on radio groups, Enter on word buttons and copy).
- Switcher contract: five names in order with correct relative paths; Exhibit marked with `aria-current="page"`; landmark named "Theme"; choosing a theme stores the id under `inspired-design-showcase.theme` and appends the section in view (checked: `#modes` to Studio, `#ambition` to Launch with storage blocked, `#introduction` from the top); choosing Exhibit stays; arriving stores `exhibit`; `@view-transition { navigation: auto; }` present and removed under reduced motion.
- All 13 section ids present exactly once; fragment arrival puts the section in view and marks it in the readout and Plan list.
- Required links present: `../../examples/`, `../../comparisons/booking/`, `https://github.com/djohnsonkc/inspired-design-skill`.
- No requests outside the local server in any run; the Archivo font loaded from the assets folder.
- Copy: success puts the exact command on the clipboard and announces it; forced failure selects the command text and says how to copy it.

## Not verified

- Screen reader announcements (NVDA, VoiceOver): live regions and names were checked in the DOM and by axe only.
- Browsers other than Chromium (Safari and Firefox rendering, the cross-document view transition in a supporting browser, the Arial fallback on platforms without the font loaded).
- Performance on a throttled profile (load time, layout shift); not measured.
- Real touch devices; touch was approximated by viewport size and target-size checks.
- Navigation into the other themes, the examples and the comparison: those pages are not in this build folder, so only the URLs were checked.
