# Hand-off: Brutalist theme

Built unattended with the inspired-design skill from `themes/brutalist/BRIEF.md` and `content/manifesto.md`. Concept: view source, the browser's raw materials at full volume. See `PLAN.md`.

Checks were run with Playwright 1.66.0 (Chromium, headless) against a local static server rooted at the site folder, so `../../switcher/` resolved as on the site.

## Quality gate

### Foundation

- **Purpose: Pass.** At 320, 768, 1280 and 1920 (screenshots) the first screen shows the title, tagline, line, the CSS switch and a contents list in which Install is the one highlighted entry; the install command is the loudest block on the page (yellow, 6px border, largest monospace).
- **Hierarchy: Pass.** Squint check on the 1280 full-page render: title, then section headings, then the highlighted claims and the install command. Hierarchy is made with size and weight, not boxes.
- **Composition: Pass.** One left edge throughout; sections share the gutter. The opening leaves the right half empty at 1280 and wider; kept on purpose as raw asymmetry, not verified with any reader.
- **Affordance: Pass.** Links keep default blue and underline; buttons are boxed native buttons; the section tags are real links to their own sections. Informational yellow (claims, note, current theme) has no border-and-button shape except the current-theme row, which is a link.
- **Workflow: Pass.** Composer states verified in the browser with the exact manifesto text: empty ("Pick an audience, a feel and an ambition to write your brief.", copy disabled); partly filled ("Still to pick: a feel, an ambition.", disabled); filled (exact six-line brief, enabled); copied (button read "Copied", status announced, back to "Copy brief" after 2s); copy failed (clipboard removed: "Could not copy. Select the brief and copy it yourself." shown and brief text selected); Start over (back to empty, focus to first radio). Clipboard contents matched the brief apart from the OS converting line endings to CRLF. Install command copy verified (clipboard held the exact command). CSS switch verified off and on. Hash arrival: `#evidence` and `#install` land at 12px from the top; `#footer` lands as far as the page can scroll (it is the last section).
- **Accessibility: Needs work (partly verified).** Keyboard pass: 40 Tab presses visited skip link, CSS switch, contents, section tags, theme links, radios, output, buttons, links and then the switcher, each with a 4px dashed outline. Radios operate with Space and arrows. Labels on all inputs; fieldsets with legends; buttons named by their visible text; live regions on status lines and output. Contrast computed by hand from the palette (link 9.4:1, link on yellow 8.7:1, error 5.9:1, disabled 7:1; black on yellow 19.6:1). Targets 44px or more for radios rows and buttons; the section tag links are 24px tall. Not done: no automated accessibility checker was run (none installed in the time box), no screen reader test, label-in-name not machine-checked (visible labels are the names throughout by construction).
- **Responsiveness: Pass.** No horizontal overflow at 320, 640 (a stand-in for 200% zoom at 1280), 768, 1280, 1920, and with the CSS switched off at 1280. The evidence table recomposes into labeled stacked rows under 720px. At 320 the switcher button sits clear of the end of the footer (104px bottom padding, kept inline so it survives with CSS off). Real text-resize at 200% and touch devices not tested.
- **Content: Pass.** Every manifesto section, list item, table row and command is present; each of the ten ids appears once (counted in the DOM). No em dashes in the page source (checked). Added UI text only: "Skip to the manifesto", "Contents", the CSS switch labels and "CSS is on." / "CSS is off.", "Current theme", "Copy command", "Copy prompt" and their status messages, and the link text "DESIGN-INSTRUCTIONS.md on GitHub". The this-theme card dimensions are this plan's positions.
- **Engineering: Pass.** Static HTML, CSS and JS, no dependencies, no build. Network log during all runs: zero requests outside localhost. No page errors. Switcher files untouched and included as the contract shows; the switcher accepted the tint (no rejection attribute).

### Identity

- **System fidelity: Pass.** Switcher used unchanged, tinted only through its three properties, at the bottom-left, opened by mouse in the test (screenshot) and reached by Tab.
- **Distinctiveness: Pass.** Tell scan on the build: no gradients, cards, shadows, centered hero, fade-ups or hover lifts. Rules, zero radius and numbers are present and justified in `PLAN.md`. Signature moment (the CSS switch) verified: with CSS off the page renders as plain browser output and the switch, composer and links still work.

### Polish

- **Craft: Pass, with notes.** Curly quotes in the one quotation. Balanced wrapping on headings. On 320 the install command wraps mid-URL (`overflow-wrap: anywhere`), which is honest but not pretty. The brief output flashes yellow for 420ms on change; under reduced motion the animation is none (verified with the preference emulated).

## Verified

Screenshots at 320, 768, 1280 and 1920 (top and full page), element screenshots of each section at 320 and 1280, composer states, both copy paths, CSS switch, hash arrival, keyboard Tab order and focus visibility, reduced motion (emulated), no external requests, switcher open.

## Not verified

Automated accessibility checker; screen readers; real browser zoom at 200%; Firefox and Safari; macOS and Linux renderings of the default faces (the stack falls back to each platform's own default serif and monospace, which is the concept, but was rendered only on Windows Chromium); forced colors mode; touch devices; performance on a throttled profile (the page loads two small local files and no fonts or images).

## Assumptions

- "Brutalist" read as raw web material rather than raw concrete; recorded in `PLAN.md`.
- The theme links in the eight-designers section use relative paths (`../../`, `../swiss/` and so on) so they work from `themes/brutalist/`; the other themes did not exist in the build folder, so those links were not followed.

## Suggestions beyond the deliverable

- Remember the CSS switch state for the visit, if the site wants the unstyled view to persist across reloads.
