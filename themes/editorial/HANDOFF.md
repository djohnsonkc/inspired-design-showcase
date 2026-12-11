# Hand-off: Editorial theme

Skill: inspired-design, step 6 quality gate. Page: `themes/editorial/index.html`, with `assets/editorial.css`, `assets/editorial.js` and two Literata font files. Plan: `PLAN.md`.

## Decisions traced to the brief

- Concept "the manifesto as a short, well-made book" comes straight from the brief's one-paragraph brief and its "unmistakable" line. Front matter (title page, edition notice holding the this-theme card, contents), seven chapters, colophon (the footer).
- One reading column, about 62 characters per line, body 17px on phones and 19px from 768px, line height 1.62: the job is sustained reading.
- One text face (Literata, built for long reading on screens), one cloth blue for the book's own marks; near-white paper rather than cream, to avoid this skill's habitual cream and terracotta look.
- Motion is still: no transitions on the page, no smooth scrolling. Anchor jumps are instant.
- Signature moment (still): a ribbon bookmark hangs over the title page on a first visit and over whichever section a link or `#<id>` opened. It appears; it never moves. Reduced-motion version is the same.
- Light and dark follow the system preference; the switcher is tinted through its three properties in both.
- The composer breaks out of the reading column at 1088px and wider so the brief sits beside the choices and updates in view. It is the one deliberate break of the column edge, along with the evidence table (48rem wide).

## Quality gate

Foundation
- Purpose: Pass. First screen is the title page (title, tagline, line) at 320, 768, 1280 and 1920 (screenshots); the contents page directly follows as section navigation.
- Hierarchy: Pass. Levels seen in renders: title, chapter heading with margin numeral, claim or subhead, body, notices. Squint test on 1280 full-page render picks title, chapter headings, then claims.
- Composition: Pass. One shared text edge at every width; the evidence table and composer break it on purpose at wide widths. Title page and colophon centered, the rest left aligned.
- Affordance: Pass. Links underlined in cloth blue; buttons bordered; the disabled copy button is dashed and muted; the current edition is marked "Current" and is not styled as a link.
- Workflow: Pass. Composer states verified in Chromium by script: empty text and disabled button; partial ("Still to pick: an audience, an ambition."); filled brief matching the manifesto's example; "Copied" for 2 seconds then back to "Copy brief", with "Copied" in a status region; copy failed (clipboard forced to reject) shows "Could not copy. Select the brief and copy it yourself." and selects the brief; Start over returns to empty. Clipboard content matched the brief (Windows converts line breaks to CRLF). Install command copy verified. Skip link, contents links and `#<id>` arrival verified (each tested section lands 16px from the top; `#footer` scrolls to the end of the page).
- Accessibility: Pass, with limits. axe-core 4.x (WCAG 2.0/2.1/2.2 A and AA, best practice, label-content-name-mismatch enabled) found no violations at 1280 light and 390 dark. Keyboard pass by script: skip link, seven contents links, eight edition links, radio groups (arrow keys change choice, brief updates), visible 2px cloth outline on every stop. Targets at least 44px tall for contents rows, radios rows and buttons. Native radio rings are left to the browser (user-agent appearance). Screen reader not tested.
- Responsiveness: Pass. No horizontal overflow at 320, 390, 768, 1280 and 1920, light and dark. At 640 and 1280 with root text at 200%, no overflow. The evidence table becomes labeled stacked rows below 640px. At 320 with text at 200% (beyond the SC 1.4.10 case) the page overflows by 92px; not fixed.
- Content: Pass. Every manifesto section, list item, table row, command and link is present (scripted text comparison; remaining differences are composer templates held in the script and URLs held in hrefs). Nothing added except interface labels: "Skip to What the skill believes", "Contents", "Copy command", "Copied", and "Could not copy. Select the command and copy it yourself." for the install copy button, modeled on the manifesto's composer wording. The this-theme dimensions are the plan's positions. Commit 21b69f7 is written as the manifesto states; it was not checked against the actual skill commit used for this build.
- Engineering: Pass. Static HTML, CSS and JS, no build, no dependencies. Switcher included unchanged with `data-theme="editorial"` and `../../switcher/` paths; its tint passed its own contrast check (no rejection attribute, no console warning). No requests outside the local server in any run. No em dashes in the page source or these documents. 144px clear under the last content at the end of the page.

Identity
- System fidelity: Pass for the switcher (unchanged files, tinted only through the three properties, bottom-left clear). The page itself is Creative freedom.
- Distinctiveness: Pass. Tell scan on the build: no cards, gradients, eyebrows, arrows, reveals or parallax. Kept with reasons: chapter numerals (the chapters are a read-in-order sequence the contents refers to); hairline rules (separate chapters and list rows; this is not a column layout); one "Current" badge (required). Serif on light paper is near the skill's habit; justified by the book subject and changed in paper and accent color.

Polish
- Craft: Pass, with one note. Curly quotes and apostrophes, old-style figures in text and tabular lining figures in tables, balanced heading wraps. Font fallback (font files blocked) rendered in Georgia with a size-adjusted fallback face and kept the layout; other platforms' fallbacks not rendered.

## Verified

Chromium (Playwright 1.66.0) against a local static server rooted at the site folder: screenshots at 320, 390, 768, 1280 and 1920 in light and dark; hash arrival for four sections; composer states including forced copy failure; keyboard tab order and radio operation; reduced motion (no running animations with the preference on); 200% text at 640 and 1280; axe-core; font loading and blocked-font fallback; external request count.

## Not verified

- Screen readers (announcements are in `role="status"` regions, but not heard).
- Safari and Firefox, touch devices, forced colors mode, print.
- Theme switching across themes end to end (other themes are not in this build folder).
- Performance on a throttled profile (fonts total about 220 KB, roman preloaded, `font-display: swap`).

## Assumptions

- "Mark this theme as the current one" is met with `aria-current="page"` and a visible "Current" label.
- The edition links use paths relative to this page (`../../` for Cinematic, `../<id>/` for the others).

## Suggestions beyond the deliverable

- None needed for the brief.
