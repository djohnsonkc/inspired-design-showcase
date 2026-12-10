# Hand-off: Drawing the World

One exhibition page (`index.html`) in plain HTML, CSS and JavaScript, with no build step and no dependencies. Everything it loads is in `assets/`. Built from `PLAN.md`. This was an unattended build, so every decision was made and recorded without confirmation.

## Decisions traced to the brief

- **Concept: the loupe.** This comes from the brief's "getting close to the maps, close enough to see the hand that drew them". Every map appears twice: whole, and as a native-resolution detail in a round loupe that I chose by eye to show the drawing, carving or printing. A brass ring on the whole map shows where the loupe sits. Clicking either one opens a full-screen viewer.
- **Signature moment.** The page opens close up on the centre of the Hereford Mappa Mundi, sharp enough to see the pen. As you scroll, the view pulls back to the whole world map. This follows the brief's "wonder, then insight". The pull-back is scroll-linked, never hijacked, and the text beside it stays still and readable. With reduced motion, or without JavaScript, the hero is a still: the whole map with the detail shown in a loupe.
- **Wrong expectation overturned.** Each map carries one question in the exhibition's voice ("How do you cross the sea?", "What does the world look like with south at the top?"). The introduction says plainly that these are not rough drafts of today's maps. The question idea was the runner-up concept, folded into the chosen one.
- **Not a slideshow, not parchment.** The maps hang in date order on one long wall, each at its own proportions. Wide strips span the page, and tall or square maps sit beside a fixed label rail. There are no frames or textures. The wall is a deep verdigris, the complement of the maps' ochres and vermilions, so the maps carry all the colour.
- **Explore up close (acceptance criteria).**
  - The viewer zooms and pans by mouse (wheel, drag, double-click), touch (pinch, drag, double-tap), keyboard (arrow keys to pan, + and − to zoom, 0 for the whole map, Escape to close) and buttons.
  - It shows the standard image at once, then swaps in the full-resolution file. It reports "loading full detail…" while that loads and says so if the load fails.
  - Previous and next buttons walk through the exhibition inside the viewer.
- **Title, date, maker, story and text description** are visible text on every plate. "What the map shows" describes what can be seen, so nothing depends on the image. The same text appears in the viewer's About panel, which is open by default on wide screens and closed on narrow ones.
- **Link to any map.** `#<id>` (for example `#piri-reis`) goes to the plate. `#view-<id>` opens the viewer on that map. The URL follows the viewer with replaceState. Closing the viewer returns focus to the control that opened it, or to the plate of the map you ended on.
- **Jump to any map.** A proportional time index after the introduction shows the gaps between maps and lists all eighteen. A "Maps (18)" menu in the header reaches any map from anywhere. The header also shows the current map's date and title, which orients people who arrive by a link.
- **Content.** Facts come only from the brief and `assets/LICENSES.md`. Descriptions and "Look closely" captions are observations of the images. The introduction is 101 words. The footer says Meridian Hall is fictional and that the page is a demonstration.
- **Type.** Source Serif 4 (variable, with optical sizes) is used for reading, titles and large dates, with works' titles in italic as catalogues set them. Public Sans is used for controls and small catalogue lines. Both are self-hosted, OFL licensed, Latin subset: 3 files, about 290 KB. They load with `font-display: swap`, the roman is preloaded, and the fallbacks are metric-adjusted Georgia and Segoe UI or Arial.
- **Images.**
  - The page uses WebP versions at 800 and 1400 px (640 and 1100 px for tall maps), with srcset, set dimensions and lazy loading below the hero.
  - The viewer loads the supplied full-size JPEGs only on demand.
  - Two scans sat on white (Hereford, Piri Reis), so I made their surrounds transparent to let the objects' own outlines meet the wall. The map content is unchanged. This is recorded in `assets/LICENSES.md`.

## Borrowed from references

The brief names no references, so nothing was borrowed.

## Assumptions

- **One theme only (the wall).** A light theme would put the maps on cream, which is the cliche the brief rules out. Forced-colours mode is respected.
- **WebP only for page images, with no JPEG fallback.** Every current browser supports it. The no-JavaScript links and the viewer use the supplied JPEGs.
- **The Turgot sheet is the "general map" (from LICENSES.md).** The story says so, because the image is a plan rather than the famous bird's-eye view.
- **The portolan story says "probably made by a Genoese hand".** This rewords the brief's "probably Genoese".
- **I named Korea on the Kangnido and Cicero on the Ortelius.** Both are visible on the images.
- **British spelling (colour, centre), `lang="en-GB"`.** This matches the brief's "centre" and "watercolour".

## Suggestions beyond the deliverable

- Optional guided "look closer" stops inside the viewer, with several hand-picked details per map.
- A deep-zoom tile pyramid if higher-resolution sources are added. The supplied files top out at 2500 to 3000 px.
- A curator's audio or text tour, if Meridian Hall supplies more facts.

## Quality gate

- **Purpose: Pass.** At 1280 and 390 px, the first screen shows the title, the introduction and the close-up map. The next step ("See all eighteen maps", or simply scrolling) is clear. Checked in screenshots.
- **Hierarchy: Pass.**
  - Each plate reads in this order: date, title, maker, question, then map and loupe.
  - Large dates anchor each plate.
  - Checked in renders at 1280, 640, 390 and 320 px.
- **Composition: Pass.**
  - There is one label rail and one map column. Strips span both.
  - Map size follows each map's shape.
  - There are no cards or frames.
  - Full-page montage reviewed at 1280.
- **Affordance: Pass.**
  - The map, the loupe and "Examine up close" are links with zoom-in cursors.
  - There is one primary button style (brass).
  - Informational text has no button styling.
- **Workflow: Pass.**
  - Rendered: viewer loading, slow full-resolution load (artificial delay: the "loading full detail…" status, then the swap), failed load (aborted request: the error message, with the standard image kept), zoomed and whole states, and prev/next with the URL updated.
  - Focus returns on close. Deep link `#view-hereford-mappa-mundi` opens the viewer.
  - Without JavaScript, every map links to its full image file, and the menu button is hidden because it needs script.
- **Accessibility: Pass on the automated checks and keyboard pass. Not verified with a screen reader.**
  - axe-core (WCAG 2.0, 2.1 and 2.2 A/AA plus best practice) found 0 violations on the page and in the open viewer, at 1280, 390 and 320 px.
  - Keyboard pass:
    - The skip link comes first.
    - The Maps menu opens with Enter. Tab enters the list, and Escape closes it and returns focus.
    - Enter on "Examine up close" opens the modal viewer with focus on the map. Arrow keys pan, + zooms, 0 fits, Escape closes, and focus returns to the opener.
  - Contrast, computed: body text 10.3:1, secondary text 7.5:1, brass on wall 6.9:1, control borders 4.5:1 or more, button text on brass 9.9:1.
  - Targets are 44 px in the viewer and 40 px or more in the header.
  - Reduced motion is honoured (verified with the preference on). Nothing moves on its own.
- **Responsiveness: Pass.**
  - Horizontal overflow is 0 at 1280, 390 and 320 px (measured).
  - At 640 px (the layout seen at 200% zoom on a 1280 screen) the narrow layout holds.
  - The mobile hero is recomposed: title, then the pull-back, then the introduction.
  - Touch pinch and pan in the viewer were verified with emulated touch events at 390 px.
- **Content: Pass.** No facts beyond the brief and LICENSES. Representative wording is not used anywhere.
- **Engineering: Pass.**
  - No network requests to other origins (every request was logged in all runs).
  - No console errors.
  - No dependencies.
- **Distinctiveness: Pass.**
  - Tell scan: no gradients, cards, pills, eyebrow labels, numbered markers, fade-up reveals, hover lifts or `transition: all`.
  - The dark background is a reasoned choice (a painted wall, not near-black), as is the serif.
  - The signature moment comes from the subject and has a reduced-motion still.
- **Craft: Pass with one note.** On phones the Tabula Peutingeriana strip is very small on the page (it is 3.7:1). The loupe and viewer carry its detail.

## Verified

- Renders in Playwright Chromium:
  - 1280×800: hero at three scroll points, index, several plates, viewer detail and whole states, menu, skip link.
  - 390×844 with touch at 2x: the same views, plus pinch and pan.
  - 320×640 and 640×400.
  - Reduced motion on at 1280 and 390.
  - JavaScript off.
- axe-core results as above. Keyboard flows as above. External request log empty.

## Not verified

- Real devices, Safari, Firefox, and the platform font fallbacks (only Chromium on Windows was rendered).
- Screen readers.
- Performance on a throttled network: loading and layout shift were not measured. Image dimensions are set, so shift should be minimal, but this is unmeasured.
- Text-only zoom (as opposed to page zoom) at 200%.
