# Hand-off: Luxury theme

## Decisions traced to the brief

- Concept "two edges": restraint shown as exactness ("restrained but not empty", "exacting but not fussy"). Every line hangs from one measure; the title's ink lands exactly on both edges.
- Signature moment: the opening title fitted to the measure, a hairline drawn once between the edges, a rubric tick at each end. Still under reduced motion; the composition carries it.
- Very low density without omission: all ten sections are present in one column, with a contents list on the first screen so every word is one step away.
- Single serif family with optical sizes; no Didone, to avoid a fashion pastiche.
- One red with one meaning (focus, selection, current theme, edge ticks).

## Quality gate

Foundation
- Purpose: Pass. First screen shows title, tagline, line and the contents list at 320, 768, 1280 and 1920 (screenshots).
- Hierarchy: Pass. Blurred view reads title, hairline, tagline in that order; later sections read claim, then paragraph. Margin headings are small by design and stay ink at 600 weight.
- Composition: Pass. Measured edges: title box and hairline both span 20 to 300 at 320, 96 to 672 at 768, 468 to 1044 at 1280, 788 to 1364 at 1920. Title ink fitted from measured ink width in Chromium.
- Affordance: Pass. Links underlined, buttons bordered or filled, radio rows clickable across their whole row; nothing informational looks clickable.
- Workflow: Pass. Composer tested in Chromium: empty text and disabled button; partial shows "Still to pick: an audience, an ambition."; filled brief matches the manifesto's shape exactly; Copied for 2 seconds with the clipboard holding the brief; failure (clipboard forced to reject) shows the failure message and selects the brief; "Start over" returns to empty. Install copy button wired the same way; its success path was not exercised by the script.
- Accessibility: Pass, with limits. axe-core 4.10.2 (WCAG 2.0 to 2.2 A and AA plus best practice, label-content-name-mismatch enabled) at 1280 and 320: 0 violations, 0 incomplete after fixes. Keyboard: Tab order skip link, contents, then section links in reading order; radios operable by Space and arrow keys; focus ring 2px rubric (screenshots). Root font at 200%: no horizontal overflow at 320 or 1280 after fixes. Targets: option rows and buttons at least 44px tall; inline links rely on the inline exception. Screen reader not tested; live region announcements checked only as DOM text.
- Responsiveness: Pass. No horizontal overflow at 320, 768, 1280, 1920. Narrow layout recomposed: headings move above content, evidence and dimensions rows stack.
- Content: Pass. Every manifesto section, list item, table row and command present; ten ids once each (counted); `#id` arrival lands each section 32px from the top (opened fresh per id); footer lands as far as the page allows. UI labels added beyond the manifesto, kept to function: "Skip to content", the contents list (section headings), "Copy command" with its "Copied" and failure message, "Current" marker, link text "DESIGN-INSTRUCTIONS.md on GitHub".
- Engineering: Pass. Static HTML, CSS, JS; no build, no dependencies. Network log during rendering: no requests outside the local server. Switcher included unchanged with `data-theme="luxury"`; no tint warning logged in the console.

Identity
- System fidelity: Pass for the switcher (unchanged files, tinted only through three custom properties, 8rem clear space under the footer). Page is Creative freedom.
- Distinctiveness: Pass. Tell scan on the build: near the cream-serif-accent tell, justified and changed (neutral paper, rubric as a state color only); small caps margin headings are the headings, not eyebrows; no cards, no centered stack, no scroll reveals. Signature noticeable at Showpiece and identical under reduced motion.

Polish
- Craft: Pass, with one note. Curly quotes and apostrophes; old-style figures in text, lining in dates; balanced wrapping on claims. Note: the contents list's top is only approximately level with the title's cap height at wide widths, not measured.

## Verified

Rendered in Chromium (Playwright 1.66.0) from a local static server at the site root: screenshots at 320, 768, 1280, 1920 (first screen and full page) and per section at 1280 and 390; composer states; tab order; focus screenshots; reduced-motion run (hairline has no animation and is fully drawn) and normal run (hairline mid-draw at 700ms); axe-core at two widths; 200% root text; `#id` landings; external request log; em dash scan of all theme files (none).

## Not verified

- Font fallback rendering (Source Serif blocked); the title's exact fit is calibrated for Source Serif 4 only and will be close but not exact on Georgia.
- Firefox and Safari, including container query units and `:has()` (the selected-row color uses `:has()`; the native radio still shows selection without it).
- Screen readers, touch devices, forced colors, throttled loading.
- Switcher keyboard behavior on this page (it is the shared component; only its presence and position were seen).

## Assumptions

- "Built by the inspired-design skill at commit 21b69f7" kept verbatim from the manifesto, as the content rule requires, even if the build ran at a different commit; the build record should note the real commit.
- Dimension positions in the this-theme card are the plan's, worded briefly.
- Light theme only.

## Unverified facts

- Font designer attribution in `assets/LICENSES.md` (Adobe) is from memory; the package names Google Inc.

## Suggestions beyond the deliverable

- Measure the title fit for the fallback face and set a second ratio under a `@supports` or font-loading class.
