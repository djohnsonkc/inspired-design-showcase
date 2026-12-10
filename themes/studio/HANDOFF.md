# Hand-off: Studio theme

Built in one unattended session from `BRIEF.md`, `content/site-content.md` and `themes/README.md`, following `PLAN.md`. Nobody was asked any questions. Each decision is recorded in the plan and summarized here.

## What was built
- `index.html`: the full home content, plain HTML. Styles are in `assets/studio.css` and behavior in `assets/studio.js`. The font is `assets/fonts/bricolage-grotesque.woff2`, and sources are recorded in `assets/LICENSES.md`.
- Concept: **the promise, carried through.** A hand-drawn spruce line underlines "It should be remarkable." in the introduction, then curls down into the left margin. From there it runs as a thread past every section. As the reader scrolls, the thread fills in and each section's knot ties off. The page keeps its promise one section at a time, and the thread stands for decisions that trace back to the brief.

## Decisions traced to the brief
- **Job: persuade a team to try the skill on their next brief.** The first screen gives the name, the tagline, the description and the "more than functional" promise. It offers four next steps: Install the skill (the primary button, which jumps to #installation), See the examples, With and without the skill, and Skill on GitHub. The "Using it" request is the second saffron field on the page, because it is the place where a reader starts.
- **The audience scans for what would change, then for how to start.** Examples moved up to come right after "What it is", because this audience needs to feel the difference early and opening the examples is a named outcome. Every other section stays in content order.
- **Warm but not cute; confident but not salesy.** Saffron and spruce on a warm white background avoid the cream, serif and terracotta default. The type is Bricolage Grotesque: a confident grotesk with slightly hand-cut forms and ink traps, set large and condensed for display and quiet for text. No added claims, badges, eyebrows or hype copy. Headings keep the content's own words.
- **The promise feels earned by the page itself.** That line is the signature moment and the origin of the thread.
- **Balanced ambition.** The signature moment is noticeable without taking over. The other designed state changes are the cross-document View Transition on theme switch, copy feedback, and knot ties.
- **The switcher contract.** It sits in a sticky saffron bar so readers can switch from anywhere and keep their section. It is the first control after the skip link, inside `nav aria-label="Theme"`. It holds five ordinary links in contract order, with Studio marked `aria-current="page"` and shown as a filled pill. The script stores the id under `inspired-design-showcase.theme` (every access is wrapped in try/catch), adds the section in view (the last one whose top is at or above 30 percent of the viewport height), and treats choosing Studio as a no-op. Loading the page stores `studio`. The CSS opts in with `@view-transition { navigation: auto; }`, and the transition is shortened under reduced motion.

## Borrowed from references
None were supplied, so nothing was borrowed. The direction comes only from the brief.

## Assumptions
- Light appearance only. The five site themes provide the variety, and dark mode was not requested.
- At 1040 px and wider, Design modes and Design systems sit side by side. The thread knot shows only on the left column's heading there, because the right column's knot would float in the column gap.
- Below 480 px, the compatibility table recomposes each row as a platform line with method and status beneath it. The column headers become visually hidden but stay in the markup.
- Each status in the compatibility table also gets a small shape (filled, half or ring). The text label always carries the meaning.

## Suggestions beyond the deliverable
- At 1280 px the right side of long text sections is empty by design: one reading column hung from the thread. A later brief could use that space for section-level navigation if readers ask for it.

## Quality gate
Evidence comes from Playwright with Chromium, run locally from `work/check.js` against a static server rooted at `site/`.

- Purpose: **Pass.** The 1280×800 first screen shows the name, tagline, description, four next steps and the promise with its line. At 390×844 the first screen shows everything up to the links, and the promise is the first thing after them.
- Hierarchy: **Pass.** I inspected screenshots at 390 and 1280. The tagline is dominant, then the primary button, then section headings. The steps and quality groups are numbered because they are real sequences.
- Composition: **Pass.** All sections share one left edge from the thread gutter. The deliberate wide breaks are examples, disciplines, steps and the paired tables.
- Affordance: **Pass.** Links are spruce and underlined, or ink and underlined on saffron. Buttons are pills. The status labels and "Pass", "Needs work" and "Not verified" are plain bold text, so they do not look clickable.
- Workflow: **Pass.**
  - Theme switch keeps the section: with Ambition in view, both a mouse click and keyboard Enter go to `../systems/#ambition`, and `systems` is stored.
  - Choosing Studio does nothing.
  - With storage throwing, navigation still happens and the page logs no errors.
  - Arriving at `#compatibility` puts the heading clear of the sticky bar.
  - Copy works: the clipboard matched the command. The button says "Copied" and the live region announces it.
  - Copy failure (clipboard rejected and execCommand failing) shows "Not copied", selects the command, and announces how to copy it by hand.
- Accessibility: **Pass on what was checked.**
  - axe-core (WCAG 2.0, 2.1 and 2.2 A and AA, plus best-practice) found 0 violations at 390 and 1280.
  - axe left some color-contrast items "incomplete". These are only text scrolled under the opaque sticky bar.
  - I computed palette contrast myself:
    - Ink on paper is 15.7:1, ink-soft on paper 7.1:1, spruce on paper 7.6:1 and ink on saffron 9.0:1.
    - The undrawn stitch color is 2.6:1. It is decorative progress only.
    - The hand-drawn line on saffron is 4.35:1, and it is decorative.
  - Tab order is the skip link, then the five theme links, then the hero actions.
  - Focus rings are visible in screenshots. Tap targets are at least 44 px tall in the switcher and links.
  - Not done: screen reader testing, and a manual check against every WCAG criterion.
- Responsiveness: **Pass.** No horizontal scroll at 320, 390 or 1280. Text at 200% has no horizontal scroll at 1280. Text at 200% does overflow at 320, but WCAG does not require that combination.
- States: **Pass.**
  - With JavaScript off, all content shows, the copy buttons stay hidden, and the thread is drawn complete.
  - With reduced motion, the thread is complete and still, nothing draws, and the copy buttons still work.
- Content: **Pass.** All 13 section ids are present exactly once. Every list item, table row, command and link from the content file is included, nothing was added, and there are no dead or `#` links. The required links appear in the content flow: examples index (3 links), comparison (3) and skill repository (2).
- Engineering: **Pass.** No build step and no runtime network requests: the request log shows only same-origin files. One font file of about 150 KB, preloaded with `font-display: swap` and a metric-adjusted Arial fallback.
- Distinctiveness: **Pass.** I re-ran the tell scan on the build. Remaining Reflex items each have a reason:
  - Three equal columns for the disciplines, because the content calls them equal.
  - Numerals only on real sequences.
  - A sticky bar, which the switcher contract needs so readers can keep their place.
- Craft: **Pass.** The copy uses curly quotes. Transitions name their properties (no `transition: all`) and animate only transform, opacity or color.

## Not verified
- Browsers other than Chromium: Safari and Firefox were not rendered. Without View Transitions support they should navigate normally, but this was not tested.
- How the switch transition actually looks: the target theme pages are not in this folder, so only the navigation URL was checked, not the crossfade.
- The fallback font: I did not render the page with the web font blocked. At 390 px the switcher fits on one line with only a few pixels to spare, so a wider fallback may wrap it to two lines.
- Performance on a throttled profile, layout shift and long tasks were not measured.
- Real devices and touch input.
