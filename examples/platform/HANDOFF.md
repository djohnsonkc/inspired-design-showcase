# Hand-off: Tidewell homepage

Deliverable: `index.html`, with `assets/site.css`, `assets/map.js` and two self-hosted font files. Plain HTML, CSS and JavaScript, no build step, no network requests at runtime. The plan is in `PLAN.md`.

## Decisions traced to the brief

- **The map is the hero.** The brief's job is "show how the parts connect so an engineer can see where their work fits", and it rules out a hero with three cards. So the first screen at 1280 is the headline, both actions and the whole system map.
- **Two planes on the map.** The data plane (Ingest, Store, Transform, Serve) sits in a shallow-blue band and the control plane (Catalog, Govern) sits above it. Engineers find their part in the band. Leaders see governance across the whole thing at the top.
- **Every line says what crosses it** ("raw data", "lineage", "access, masking"). This answers "see why each connection exists". Selecting a part brightens and labels its lines and fills the panel with each connection in and out, plus one sentence on why it exists.
- **Concept: a hydrographic chart.** It comes from the name Tidewell and from how charts work: water is where things move, and magenta marks the rules. Magenta is used only for governance (policy lines, Catalog and Govern, the governance section). Flow labels are italic, following the chart convention for water features.
- **Overturning "a platform means replacing every tool"**: the "Keep the tools you already use" section maps open table formats, SQL, Python and orchestration to the parts they touch. No third-party product names appear.
- **Text equivalent**: the Docs section describes every part and connection in text. Each entry has a "Show on the map" button. With JavaScript off, a plain text flow summary takes the map's place.
- **Showpiece signature moment**: data visibly moving along the lines, and a part's lines labeling themselves when it is selected. There is a pause control, the animation stops off screen and in hidden tabs, and with reduced motion it starts paused.
- **Walkthrough**: "Walk through the six parts" steps through them in order with previous and next buttons. "Part 2 of 6" is honest numbering because this is a real sequence.
- **Mobile**: the map recomposes rather than shrinks. Data flows top to bottom, the control plane moves to the right and Transform to the left. Between about 700 and 1060 px, the vertical map sits beside a sticky panel.
- **Honest content**: the page says Tidewell is fictional, in the hero and in the footer. The demo form validates input. On submit it says nothing was sent, instead of faking a booking. "Read the docs" goes to the in-page Docs section, which says the full documentation is outside this example.

## Assumptions

- Govern's policies are split by where they apply: access and retention in Store, access and masking in Serve. The brief says the policies apply to Store and Serve but does not split them.
- "Existing orchestration" is shown as keeping your scheduler for Ingest and Transform jobs. The brief only says Tidewell works with it.
- The demo copy ("An engineer will walk through the six parts with you") is representative and makes no claims about timing or price.
- Light theme only (`color-scheme: light`). The concept is a paper chart, and one theme keeps every contrast pairing checked.

## Suggestions beyond the deliverable

- A dark "night chart" theme with its own checked palette.
- Arrow-key movement between the parts on the map, in addition to Tab.
- Real documentation pages behind "Read the docs" once the product exists.

## Quality gate

- Purpose: Pass. At 1280x800 the headline, Book a demo, Read the docs and the whole map are on the first screen (`v-1280-top`). At 390 the headline and actions come first, then the map.
- Hierarchy: Pass. The squint test on the 1280 render picks out the headline, the map's six boxes and the primary button.
- Composition: Pass. One content column, 5/7 splits for the text sections, and the map breaks out as the focal point. Containers are rules and the band. There are no card grids.
- Affordance: Pass. The parts are bordered buttons with hover, focus and pressed states. Informational part names in "Your tools" were changed from blue to bold ink so they do not look like links. Book a demo looks the same in all three places.
- Workflow: Pass. Tested with no part selected and with one selected, the walkthrough from start to end, Escape clearing and returning focus to the part, `?part=` restore on reload, in-panel links to other parts, and "Show on the map" from Docs. The form was tested with an empty submit (all three errors, focus on the first), a bad email (specific message, focus on the email field) and a valid submit (honest status message).
- Accessibility: Pass on the automated and keyboard checks below. axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice) found 0 violations at 1280, 1024, 390 and 320, both with no part selected and with Serve selected. The keyboard pass covered tab order (skip link, header, hero, the six parts in flow order, then the flow toggle), Enter and Space to select, Escape to clear, and a visible focus ring (`v-1280-kbfocus`). Selection is announced through a polite status region. The drawing is `aria-hidden` because the panel and Docs carry the same content. Screen readers were not tested by hand, so this is not a WCAG conformance claim.
- Responsiveness: Pass. No horizontal scroll at 1280, 1024, 390 or 320 (scrollWidth equals the viewport). Map renders were checked with Store, Govern, Catalog and Transform selected at 1280, 390 and 320.
- Content: Pass. All copy comes from the brief or is plainly representative, and fiction is stated twice. There are no metrics, logos or testimonials.
- Engineering: Pass. No console errors, no page errors, and 0 requests to anything other than the local server. JavaScript off was tested: the map is hidden and the fallback text shows.
- System fidelity: Not applicable (Creative freedom, greenfield).
- Distinctiveness: Pass. Tell scan on the build: no gradients, no card grid, no stats hero, no scroll reveals, no tracked-out eyebrows, no arrows on links. The navy primary button is justified as chart ink, with magenta reserved for rules.
- Craft: Pass with notes. Selection changes fade in 200 ms. Labels sit off the lines. On the narrow map, a few control-plane labels sit close together when Govern or Store is selected (still legible, checked in `v-390-govern`).
- Motion: Pass. Packets were confirmed moving, then still after Pause. With reduced motion emulated, packets do not move, the toggle reads "Play flow" and smooth scrolling is off. Behavior was checked by reading element positions over time, not by watching video.

## Verified

- Rendered in Chromium (Playwright) at 1280x800, 1024x768, 390x844 and 320x700. Full-page and map-state screenshots were inspected as images.
- axe-core 0 violations in 8 runs, plus the keyboard, form, URL-state, reduced-motion and JavaScript-off checks described above.
- Font: Instrument Sans upright and italic load from `assets/fonts` (confirmed through `document.fonts`). The fallback face (Arial with overrides) was measured against Instrument Sans on a long sentence: 1660.4 px against 1660.3 px, so swapping fonts should not reflow text. The font budget is 2 files, about 119 KB, `font-display: swap`, upright preloaded.
- Text at 200%: with the root font size doubled at 1280 there is no horizontal scroll and no clipped text. The map's node and label sizes are in px, so they scale with browser zoom (which at 200% gives the checked 640 px narrow layout) but not with a root-font-only change.

## Not verified

- Real screen readers (NVDA, VoiceOver, JAWS), Safari and Firefox rendering, and real touch devices. Touch targets were checked by size only: parts are at least 44 px tall on mobile.
- The Arial fallback on macOS, Linux and mobile platforms. The fallback was measured only on this Windows machine, so "Helvetica" and "Liberation Sans" are unmeasured.
- Performance on a throttled profile (LCP, CLS and long tasks were not measured). The animation uses about 20 SVG transforms per frame, which is likely light but unmeasured.
