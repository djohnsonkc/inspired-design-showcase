# Hand-off: Merrow Basin grid overview console

A one-screen clickable prototype in plain HTML, CSS and JavaScript (`index.html`, `assets/console.css`, `assets/console.js`, two self-hosted font files). No build step and no runtime network requests.

## Decisions traced to the brief

- **Dark until something is wrong.** The organizing idea comes from the control room annunciator panel. Normal values use plain greys with no color. Color, fill and weight appear only on abnormal conditions, which serves "abnormal conditions stand out instantly against a settled normal state" and "avoid anything that draws the eye without meaning something".
- **Status strip (signature moment).** Six windows (Frequency, Load and reserve, Interties, Lines, Telemetry, Forecast) have three states. Normal is dark. An unacknowledged alarm lights the window with a solid fill. Once the alarm is acknowledged, the window goes to an outline. Each state is also written out in words ("High, unacknowledged") and shown by shape (filled or outlined triangle, diamond or circle), so nothing depends on color. The lit-to-outlined change is a 200 ms fade, and it is instant with reduced motion. Each window links to the panel it summarizes.
- **Top alarm found in seconds.** Alarms are sorted by severity, then newest first. The highest-severity unacknowledged alarm is at the top and is already selected, with its detail open. At 1280 by 800, the Acknowledge button is on the first screen (its bottom edge is at 727 px). The sort order stays fixed after an acknowledgement, so rows never move under the operator's hand. Acknowledged rows step down to regular weight and secondary color.
- **Keyboard acknowledgement.** The alarm list is a single tab stop (a listbox). Arrow keys, Home and End move through it. A acknowledges the selected alarm and only works while the list has focus, so it cannot fire from anywhere else. The Acknowledge button is the next tab stop. After an acknowledgement, focus goes back to the list. The row shows initials and time ("RO 14:03:20"), the detail shows "Acknowledged by R. Osei (RO) at 14:03:20", and a polite live region announces it.
- **Stale and lost telemetry are told apart by shape and words.** Stale values get a dotted box, a clock icon and a live age ("Stale 41 s", counting up). Lost telemetry gets a hatched fill, a struck-circle icon and "No data, lost since 13:39:50".
- **Supervisors.** The header shows unacknowledged versus active counts. The alarm heading gives a per-severity summary. An acknowledgement column shows who acknowledged each alarm and when. In the flood scenario, some alarms were acknowledged by a second operator (JP).
- **Not a marketing dashboard.** There are no gradients, glows, hero numbers or charts that animate. The only figures larger than body text are the frequency and the reporting count, at 22 px. Bars are flat, with a limit tick.
- **Type.** Atkinson Hyperlegible Next (400 and 700) was chosen because its characters stay distinct at reading distance and it was designed for low-vision readers. All figures use its tabular numerals.
- **Theme.** Dark only, using neutral mid-greys rather than near-black, because the room is dimmed and alarm colors must read true.
- **States built:** normal, unacknowledged, acknowledged, stale, lost telemetry, no active alarms (with the last cleared time), overflow (28 alarms in a list that scrolls inside its panel while counts stay visible), and filter no-results (with a "Show all alarms" button). A dashed "Prototype controls" box switches scenarios, pauses or resumes the simulation (paused also covers WCAG 2.2.2 for auto-updating values) and resets acknowledgements.
- **Representative data.** The header says "Representative data. Simulated for this prototype." The prototype box repeats this and says the authority is fictional. All brief values are used as given. The figures not in the brief are representative and appear only in the prototype: substation names and zone assignments, the 47-substation count, the stale timestamp 14:02:39 for the Pell Creek to Wyeth line, the all-clear values and the 24 extra flood alarms.

## Changes from PLAN.md

- I dropped Atkinson Hyperlegible Mono. The text face turned out to have true tabular figures, and the mono set decimal points and units at full width ("59 . 97"), which read worse at a glance. This also saves two font files.
- I moved the Acknowledge button from below the detail facts to the top right of the detail, so it is on the first screen at 1280 by 800.
- I made Zones a full-width panel so the condition column does not wrap, and paired Telemetry with Generation.
- I took the bar meters out of tables below 361 px, and the zone share column too, so the page fits 320 px. The percentage stays in each row.

## Borrowed from references

The brief gave no references. The annunciator idea comes from the subject's own equipment, not from any product.

## Assumptions

- The current operator is R. Osei, shown as the initials RO. "J. Park (JP)" is an invented second operator used only in the flood scenario.
- There is no bulk "acknowledge all". In a control room it encourages acknowledging without reading, so I left it out. See the suggestions below.
- The simulated clock starts at 14:03:20. The frequency moves between 59.96 and 59.98 Hz every 3 s and stays inside the normal band.

## Quality gate

- Purpose: Pass. At 1280 px, the first screen shows the lit strip, the top alarm already selected and the Acknowledge button (screenshot at 1280 by 800, button bottom at 727 px).
- Hierarchy: Pass. In the render, the lit windows and the bold unacknowledged rows dominate, and the normal state stays quiet. Low-severity windows get the same fill strength as High. Severity is told apart by shape and word, not by weight.
- Composition: Pass. There are two columns with a shared top edge. At 390 px the page recomposes: the strip becomes a two-column grid, alarm rows become stacked cards and the panels stack (full-page screenshot).
- Affordance: Pass. Windows are links, rows are options, and Acknowledge is the only filled button. Informational values are not boxed like controls.
- Workflow: Pass. Checked by script: select, acknowledge by A and by button, filter, filter no-results and its recovery, zone open, "Open alarm" from a zone, the three scenarios, reset, and pause. Focus survives the one-second ticks.
- Accessibility: Pass on automated and keyboard checks. axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice) found 0 violations at 390 and 1280 px in all three scenarios, with filter no-results showing and with a zone open. A scripted keyboard pass covered tab order, arrow keys, A, Enter on Acknowledge and focus return. Focus rings are visible in screenshots. The page has no horizontal scroll at 320, 390, 640 (a stand-in for 1280 at 200% zoom) and 1280 px. Reduced motion was checked with the preference turned on (transition duration 0s). Screen reader output was not tested with a real screen reader.
- Responsiveness: Pass. Renders checked at 390 and 1280 px; reflow checked at 320 and 640 px. Dark theme only.
- Content: Pass. The brief's values are used verbatim and representative data is labeled.
- Engineering: Pass. Request logging showed only the page's own files, served from a local test server. `node --check` passed. There are no dependencies.
- Distinctiveness: Pass. The tell scan found a dark UI (justified by the dimmed room) and a strip of six windows (justified: they show state, not big KPI numbers, and stay dark when normal). There are no gradients, no left-border-only status and no decorative mono. The signature moment works with reduced motion as an instant change.
- Craft: Pass, with one nit. Figures are tabular, units use non-breaking spaces and "N-1" does not break across lines. The nit: the alarm detail can leave empty space under the left column at 1280 px.

Verified: everything above was checked with Playwright Chromium renders and scripts (in `work/`). Screenshots: 390 and 1280 px for current shift, flood and all clear; the acknowledged state; filter no-results; the West zone open; 640 and 320 px; focus states.
Not verified: Firefox, Safari and real Windows or macOS font fallback (Arial was measured to within 0.3% of the loaded face's width, but not rendered on other platforms); real screen readers; the three-second recognition target with real operators; distance legibility on a control-room wall display; performance on a throttled profile.

## Suggestions beyond this prototype

- Shelving and suppression for nuisance alarms during a flood, with audit.
- A guarded "acknowledge selected group" for floods: a multi-select with confirmation, not acknowledge-all.
- An audible alarm with a silence control, matched to the visual lit state.
- A one-line diagram view (the runner-up concept) as a second screen, linked from the Lines and Interties windows.
