# Hand-off: Systems theme

Built: `themes/systems/index.html`, `assets/systems.css`, `assets/systems.js`, five woff2 files and their licenses in `assets/fonts/`, `assets/LICENSES.md`. Plan: `PLAN.md`. Unattended build: no questions were asked; every decision is recorded here or in the plan.

## Decisions traced to the brief

- **Concept: the process as a pipeline with parameters.** The brief asks that "the process and its rules read as a system an engineer could reason about". The left rail is the pipeline: six numbered stages on one wire, with the modes, design systems, ambition and quality sections branching off the stage that takes them (stage 1, 2, 4 and 6, each stated in the content). Runner-up was a specification document with a clause index; rejected because it describes structure rather than showing it.
- **Section order.** Parameter sections follow the stage that takes them: how it works, modes, design systems, ambition, quality. This reorders ambition after design systems (content order was ambition, modes, design systems). Every id is present once; the switcher's "section in view" logic does not depend on order.
- **Install within a minute.** The recommended command with a copy button sits on the first screen, with one-step links to all install methods and compatibility. The installation section shows every command, each with its own copy button. A "This device" marker appears beside the matching manual-copy block when the platform can be read.
- **Compatibility without prose.** Status is a word plus a shape: filled square for Verified, half-filled for Experimental, outline for Not tested. The same three glyphs mark Pass, Needs work and Not verified in the quality section, because both scales are evidence levels. Never color alone.
- **Overturning "a prompt that makes things look nicer".** Stage cards name their inputs ("Takes a mode: Create, Extend, Refine or Audit"), the quality gate is drawn as an ordered cascade (Foundation, then Identity, then Polish), and each parameter section states which stage sets it.
- **Type.** Atkinson Hyperlegible Next (text) and Mono (commands, section ids), chosen because they disambiguate l, 1, I, 0 and O, which matters when people read and copy commands exactly. Five files, about 58 KB, `font-display: swap`, size-adjusted local fallbacks.
- **Color.** Neutral ink on light paper; one blue for links, the wire and focus; three status colors. Dark mode redefined on its own terms, following the system preference. No light/dark toggle, because a second "theme" control next to the theme switcher would confuse the word.
- **Signature moment (Balanced).** A marker travels the rail as the reader moves through the page; in a parameter section, the owning stage fills and its branch highlights. Hovering or focusing a stage's parameter link in "How it works" lights the matching branch. Reduced motion: the marker moves without sliding. Designed transitions: copy feedback, the narrow-width rail disclosure, and a cross-document view transition (removed under reduced motion).
- **Switcher.** Shown open in a top bar that is sticky at desktop widths, so the reader's section can be kept when switching from deep in the page. Follows `themes/README.md`: first control after the skip link, five names in order, `aria-current="page"` on Systems, ordinary relative links, storage wrapped in try/catch, section kept on switch, current theme does nothing.

## Borrowed from references

None supplied. Nothing was looked at.

## Assumptions

- "Reorder within reason" covers moving ambition after modes and design systems to follow the stage order.
- The stage-to-parameter links (mode in stage 1, policy in stage 2, ambition in stage 4, the gate in stage 6) restate what the content says; no new claims.
- Repeating the recommended install command in the introduction is presentation, not an added claim.
- Each heading carries its section id as a visible deep link (`#modes`), aimed at engineers who link to sections; the id is hidden from screen readers to keep heading names clean.

## Suggestions beyond the deliverable

- A shared "copy link to section" behavior on the `#id` labels, if other themes want deep links.
- With JavaScript off at narrow widths, the full rail sits above the introduction. It works, but a no-script version could place it after the introduction.

## Quality gate

- Purpose: Pass. At 1280 the first screen shows the title, the intro, the install command with Copy, and links to all methods and compatibility (screenshot). At 390 the install block is visible on the first screen.
- Hierarchy: Pass. Screenshots read in planned order: title, install, then section headings; the rail recedes in muted ink until active.
- Composition: Pass. Two shared edges (rail, main); tables, lists and code share the main column width; containers used only for the install block, the two method summaries, code and the gate cascade.
- Affordance: Pass. Links are underlined blue; buttons are bordered; the current theme is filled ink with no hover change; informational status glyphs are not interactive.
- Workflow: Pass. Copy success ("Copied", announced) and failure ("Copy failed", message, command selected, announced) both exercised in a browser. Fragment arrival lands the section below the sticky bar at 1280 and 390. Theme switch from `#compatibility` went to `../studio/#compatibility` and stored `studio`; with storage throwing, switching still navigated (to `../launch/#modes`) with no script errors. Choosing Systems does nothing.
- Accessibility: Pass for automated checks and the keyboard paths tested; screen reader not tested. axe (WCAG 2.0/2.1/2.2 A and AA plus best practice) reports no violations at 1280 and 390 in light and dark, and at 320. Tab order: skip link, Editorial, Systems (`aria-current="page"`); focus ring visible (screenshot). Narrow rail disclosure: `aria-expanded` toggles, Escape closes and returns focus to the button. Root font size at 200% at 1280: no horizontal overflow. Tables have captions, column headers and row headers. Branch links were raised to 24 px targets after axe flagged them.
- Responsiveness: Pass. No horizontal page scroll at 1280, 390 or 320, with JavaScript on or off. Narrow layout recomposed: rail becomes a sticky disclosure, two-column lists stack, gate indent reduced. Long commands wrap with a hanging indent instead of scrolling.
- Content: Pass. A script checked every sentence, list item and table cell from `content/site-content.md` against the rendered text; all present (the only differences were label punctuation where "Term:" became a term and definition pair). No claims added.
- Engineering: Pass. Plain HTML, CSS and JavaScript, no build step. No requests outside the page's own origin in any run. No console errors on the page.
- System fidelity: Not applicable (Creative freedom). The switcher contract is met as above.
- Distinctiveness: Pass. Tell scan on the build: no gradients, card grids, hero stats, fade-up reveals or arrows on links. Reflex items kept with reasons: blue links (link convention for an expert audience), a sticky side nav (it is the process diagram), numbered markers (stages and gate groups are real sequences), monospace only for commands and section ids.
- Craft: Pass with a note. Tabular numerals, curly quotes, balanced heading wraps. At 390 long URLs in commands break mid-word; copy buttons give the exact text.

## Verified

Rendered in Chromium (Playwright) at 1280×800 and 390×844, light and dark, plus 320×700; JavaScript off at 390; reduced motion (marker transition 0s, smooth scrolling off); copy success with clipboard contents compared to the exact command text; copy failure; storage blocked; theme switch keeping the section; fragment arrival; keyboard order of the first three stops; rail disclosure with Escape; axe in five configurations; no external requests; all 13 section ids present once; all three required links present; all fonts loaded from the assets folder.

## Not verified

- Screen readers (NVDA, VoiceOver): not run.
- Cross-document view transition: the target theme pages are not in this build folder, so the transition was not seen; reduced-motion CSS for it was read, not watched.
- Firefox and Safari: only Chromium was used.
- Fallback fonts with the web fonts blocked: not rendered; the size-adjust values are estimates.
- Performance on a throttled profile: not measured.
- The slide of the rail marker was seen only as start and end states in screenshots; motion itself was not watched.
