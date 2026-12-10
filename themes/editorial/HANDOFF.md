# Hand-off: Editorial theme (site root)

Built unattended from `BRIEF.md`, `content/site-content.md` and `themes/README.md` with the inspired-design skill. Plan: `PLAN.md` in this folder.

## What was built

- `index.html` at the site root, with `themes/editorial/assets/editorial.css`, `editorial.js`, three self-hosted font files and `LICENSES.md`.
- Concept: the essay with a margin. Section headings hang in a left margin so scanning down it reads as the contents; the right column is a single reading measure (about 66 characters). The thesis, "Teach design judgment, not design taste.", is the one line allowed out of the measure, at display size with more space around it than anything else on the page.

## Decisions traced to the brief

- Long-form serif (Literata, built for screen reading, with optical sizes) at 19 px body: "comfortable long-form reading; generous text size and line length control".
- Hanging heads and a contents list in the margin beside the introduction: readers "scan first for the philosophy and how quality is judged".
- No cards, icons, eyebrows, stats or hero calls to action: "must NOT become a marketing landing page with feature cards and hype".
- Neutral paper rather than cream and a blue-pencil accent (the editor's tool) for links, focus and the current-theme mark only: avoids the warm-cream-serif-terracotta default; one color, one meaning.
- Ambition Quiet (stated in the brief). Signature moment is still: the thesis setting.
- Sections reordered within reason: examples and about-these-themes come before installation and compatibility, so the argument ends at the evidence. Every id appears once.
- Header link to the comparison is labeled "Comparison" (short enough for 390 px); the content flow keeps "With and without the skill".
- Light and dark follow the system preference; no separate toggle.
- Sticky top bar (added after rendering; see "Changes made during the build" in `PLAN.md`) so the switcher can keep the reader's section mid-page. At narrow widths it tucks away while reading down and returns on scroll up or focus.

## Borrowed from references

None supplied. No outside direction was used.

## Assumptions

- "Links:" in the credits section is a list label, not content; the four links are present as a list without that label.
- The copy buttons are omitted without JavaScript (commands remain selectable text).
- Clipboard text on Windows uses CRLF line endings; this is the operating system's conversion of the exact command text.

## Quality gate

Rendered with Playwright Chromium (headless) against a local static server. Scripts in the build's `work/` folder.

- Purpose: Pass. At 1280 x 800 the first screen shows the switcher, the three required links, the title, tagline and the full introduction; what-it-is and the philosophy follow with nothing unrelated between (screenshots light-1280-top, thesis-1280).
- Hierarchy: Pass. Levels seen in render: title, thesis, hanging heads, h3, body, secondary notes. Thesis is the second strongest element after the title at both widths.
- Composition: Pass. Two shared vertical edges (margin, column) on every section; the thesis is the single deliberate break. Narrow recomposes to one column with heads above text.
- Affordance: Pass. Links are underlined blue; the current theme is ink, bold, with a bar above and no underline; informational text never uses the link color. Copy buttons share one style.
- Workflow: Pass. Checked: skip link moves focus to main; Enter on Editorial does nothing; switching from `#quality` (1280) went to `themes/studio/#quality`, from `#ambition` at 390 to `themes/launch/#ambition`, from the top to `#introduction`; stored value is `editorial` on arrival and the chosen id on switch; with `localStorage` throwing, switching still navigates and no page errors; with JavaScript off the switcher links navigate and no copy buttons show; copy success puts the exact text on the clipboard, shows "Copied" and announces it; copy failure shows "Copy failed", explains, selects the command and announces it. Fragment arrival at `#philosophy`, `#installation` and `#credits` lands with the heading clear of the bar.
- Accessibility: Pass for automated checks; manual items noted. axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice): zero violations in light and dark at 1280 and 390. Keyboard order verified: skip link, Editorial, Systems, Studio, Launch, Exhibit, Examples, Comparison, Skill repository, then contents. Focus ring visible (screenshot focus-switcher). Reflow: no horizontal overflow at 1280, 640 (200 percent zoom equivalent), 390 and 320. Screen reader not tested; WCAG conformance not claimed from automated checks alone.
- Responsiveness: Pass. 1280, 640, 390 and 320 rendered; light and dark both inspected at 1280 and 390.
- Content: Pass. Script compared every content line, list item and table cell of `site-content.md` with the page text; only list-label formatting differed (and the "Links:" label noted above). Commands reproduced exactly.
- Engineering: Pass. No runtime requests outside the page's own origin (request log at four configurations). No build step. Fonts total about 236 KB in three files, roman preloaded, `font-display: swap`.
- System fidelity: not applicable (Creative freedom, no existing system).
- Distinctiveness: Pass with stated reasons. Reflex tells present by intent: serif on a light page (long reading, neutral paper, blue accent). No other Reflex tells found in the rendered page.
- Craft: Pass. Curly quotes and apostrophes, balanced heading wraps, non-breaking "WCAG 2.2 AA", tabular step numbers. Fallback (Georgia via a size-adjusted face) rendered with fonts blocked; hierarchy and the thesis survive.

## Verified

Screenshots at 1280 and 390 (light and dark, top and full page), 640 and 320 full page, thesis, installation and compatibility views, copy success and failure states, focus on the skip link and switcher, narrow bar tucked and returned, font-blocked fallback. axe runs, keyboard order, switcher behavior, storage blocked, JavaScript off, network log, reduced-motion computed transitions.

## Not verified

- Cross-document View Transitions in a supporting browser (the target theme pages are not in this build folder), and their reduced-motion version; only the CSS is in place.
- Screen reader announcement of the switcher and the copy status.
- Fallback fonts on macOS, Linux, iOS or Android; only the Windows/Chromium fallback was rendered.
- Firefox and Safari rendering.
- Loading performance on a throttled connection.

## Suggestions beyond the deliverable

- If the other themes name view transition elements, a shared name on the page title could give a calmer handoff between themes; nothing here depends on it.
