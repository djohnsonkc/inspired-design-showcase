# Hand-off: "Walking" reading page

Built unattended from `BRIEF.md` with the inspired-design skill. Mode Create, policy Creative freedom, ambition Quiet. Plan in `PLAN.md`.

## What was built
- `index.html`: the full essay as static HTML (95 blocks: prose paragraphs and two verse passages, each with an id such as `#p42`), title, author, first publication, reading time and a colophon. Generated from `assets/walking.txt` by a build script kept outside the deliverable; the text is unchanged apart from Gutenberg's `_underscores_` becoming italics.
- `assets/reading.css`, `assets/reading.js`: styles and behaviour. No libraries.
- `assets/fonts/`: Literata (OFL), three woff2 subsets, 265 KB in all.

## Decisions traced to the brief
- **Start reading at once** (acceptance: within one screen): no dialog, no gate. The first paragraph begins within the top 400 px at 390 and 1280 px wide (screenshots).
- **Reading time and progress**: "About 53 minutes to read, 12,109 words" under the title (230 words a minute); the bar shows "About N min left", then "Finished".
- **Return to your place**: the paragraph at the reading line is saved in localStorage as you scroll and when the page is hidden. Next visit, a note under the title quotes the opening words of that paragraph and offers "Continue where I left off" (jumps there, marks it "You left off here", moves focus to it) or "Start from the beginning". After you reach the end, the note says so instead. A paragraph link in the URL takes priority and no note is shown.
- **Move between parts**: the essay has no sections, so the page offers seven landmarks named in Thoreau's own words, and says the editors added them. On wide screens they sit on the route in the left margin; on narrow screens they open from "Landmarks" in the bar.
- **Text size**: five steps (90 to 150 percent), saved, and the line you were reading stays where it was when the size changes. Browser zoom also works.
- **Light and dark**: follows the device by default; "Light" and "Dark" overrides are saved and applied before first paint.
- **Storage unavailable**: everything works for the visit; the Text panel says the place will not be kept and suggests landmark links or a bookmark instead.
- **No JavaScript**: full text, meta and landmark links render; the bar and panels are not shown.
- **Print**: text only, black on white, 11 pt, about 66 characters a line.
- **Not a news template** ("must NOT become"): no sidebar of other content, no share buttons, no sign-up, no images; the only chrome is a 48 px bar.

Concept: **the route**. Reading is a walk: progress is distance along a path, and the path's colour moves from afternoon green to evening amber because the essay sets out in the afternoon and ends in a meadow at sunset. That is the signature moment; it is still, it responds only to reading, and has no animation, so reduced motion needs nothing separate. Runner-up was "four sittings" (suggested stopping points); its useful part, time left, is kept.

Borrowing: no inspiration references were given, so nothing was borrowed.

## Changes from the plan
- Reading time shows the exact rounded figure (53 minutes) rather than a multiple of five, so it matches the bar.
- The route fill is a gradient along the path rather than one colour that changes, so the evening colour sits at the end of the walk.
- Hyphenation only on narrow screens, and only for long words; it was too frequent at 390 px.
- Rail labels move apart when two landmarks are close on short windows; the dots stay at their true positions.

## Quality gate
- Purpose: Pass. Title, meta and the first paragraph are on the first screen at 320, 390 and 1280 px (screenshots).
- Hierarchy: Pass. Title, then essay, then quiet meta and controls; the squint test leaves the column and title.
- Composition: Pass. One column; rail aligned to it; no cards apart from the return note, which is one thing people act on.
- Affordance: Pass. Bar buttons, panel controls and links are distinct; the route labels are links and are styled as links on hover and focus.
- Workflow: Pass. First visit, return, finished, paragraph link, forget place, storage blocked and no JS all exercised in a browser.
- Accessibility: Pass on what was checked. axe-core (WCAG 2.0 to 2.2 A and AA plus best practice) with no violations at 390 and 1280 px in light and dark, with each panel open, and on the return note. One run showed a contrast result on the return note immediately after switching colour scheme mid-page; it was a 150 ms colour transition being sampled, and the same state loaded in dark has none. Keyboard: skip link, bar buttons, panel controls, Escape returns focus to the button, landmark links move focus to the paragraph 24 px below the bar. Token contrast computed: body text 14.2:1 light, 12.5:1 dark; secondary text 6.9:1 and 7.3:1; route fill against its track 3.5:1 or more. Screen reader not tested.
- Responsiveness: Pass. No horizontal scroll at 320, 390, 640 (1280 at 200 percent) and 1280 px, including at the largest text size.
- Content: Pass. The page text equals the source word for word (checked in a browser with whitespace normalised). Landmarks are labelled as editorial. No invented claims.
- Engineering: Pass. No build step, no runtime network requests (every request during the checks went to the local server), no console errors.
- Distinctiveness: Pass. Reflex tells checked: the cream, serif and terracotta look is avoided (pale grey-green paper, amber reserved for one meaning); no eyebrows, middle dots, arrows, cards or left-border callouts.
- Craft: Pass. Curly quotes and dashes from the source; tabular figures in the bar; old-style figures in the essay; balanced wrapping in the publisher line.

## Verified
- Rendered with Playwright Chromium, served over local HTTP: 320, 390, 640 and 1280 px; light and dark; first visit, middle, end, return, return after finishing, paragraph link, larger and largest text, storage blocked, JavaScript off, reduced motion on, print media at A4 width, Literata blocked (fallback face).
- Fallback face: Georgia with `size-adjust: 106.7%`, measured so a paragraph wraps to the same height as in Literata.

## Not verified
- Browsers other than Chromium (Safari, Firefox) and real phones.
- Screen readers.
- Android's fallback (no Georgia; falls to Noto Serif), not rendered.
- Printed PDF pagination: the PDF was generated but not viewed page by page; print styles were checked as rendered print media.
- Performance on a throttled connection.

## Assumptions
- 230 words a minute for reading time.
- Place is kept per browser only; there are no accounts.
- Landmark choice and labels are editorial judgement.

## Suggestions beyond this page
- A library page for more essays, each with the same reading page.
- Sharing a link to the current paragraph from the Text panel.
