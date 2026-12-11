# Hand-off: Maximalist theme

Skill step 6 report. Built unattended with inspired-design; the plan is in PLAN.md.

## Decisions traced to the brief

- Concept "Overprint: eight plates, one sheet" comes from the line "Same words. Different designer." and the eight themes. Every layer is manifesto material: the title overprinted in eight inks, word textures set from the eight dimensions, the principle claims and the round commits, plate shadows on each heading.
- Richness held in order (brief: "rich but not chaotic", "content always findable"): a contents plate on the first screen links to all nine other sections, and a sticky bar names the current section and opens a Sections list.
- Showpiece signature moment in the hero: eight plates slide into register on arrival (about 1.4 s, text readable from the first frame) and shift by depth with a mouse pointer. Reduced motion holds the same eight layers still.
- One variable face (Anybody) pushed across width and weight; in the eight-designers section each name has its own width and weight. Reading text uses the system UI stack.

## Quality gate

- Purpose: Pass. Title, tagline, line and links to every section are on the first screen at 320, 390, 768, 1280 and 1440 (screenshots).
- Hierarchy: Pass. Squint read on the 1280 first screen and full page: title, then line, then the contents plate; each sheet leads with its heading.
- Composition: Pass. One 1320px content width and gutter throughout; slabs and lists break the 12-column rhythm on purpose. Grids recompose to one or two columns at narrow widths; slab rotations go flat under 760px; tables become labeled stacks.
- Affordance: Pass. Links are underlined or filled ink blocks; buttons are bordered blocks; the dimension meters and commit chips are not interactive and do not look like buttons. Copy buttons share one style.
- Workflow: Pass. Composer tested in the browser: empty, partly filled ("Still to pick: a feel, an ambition."), filled (exact brief text matched the manifesto example), copied (button "Copied", status announced, reverts after 2 s, clipboard contents read back), copy failed (clipboard permission denied: message shown and brief text selected), reset (back to empty, copy disabled). Install command copy verified via clipboard read back. Hash arrival: #opening, #manifesto, #evidence, #try-it, #install land 59 to 62px from the top, just under the 56px bar; #footer sits at the page end, as far as the page can scroll.
- Accessibility: Needs work (one known, argued exception). axe-core 4.x with WCAG 2.0/2.1/2.2 A and AA, best-practice and experimental rules (label-content-name-mismatch on): one rule flagged, color-contrast on the decorative word-texture spans, which are aria-hidden and pure decoration (exempt under SC 1.4.3); left as is and reported. No other violations. Keyboard pass: Tab order is skip link, brand, Sections, contents links, then page order; Sections opens with Enter, Tab moves into its list, Escape closes and returns focus to the button. Visible focus ring (3px outline plus halo) on every ground. Targets 44px or more for bar, contents, choices, buttons and footer links. Screen reader not tested. 200% text zoom not tested.
- Responsiveness: Pass. No horizontal overflow at 320, 360, 390, 414, 768, 1280, 1440 (scrollWidth equals clientWidth). The switcher button sits bottom-left; footer keeps 7rem of bottom padding so the end of content is clear of it (end-of-page screenshot at 320).
- Content: Pass. Every section, principle, step, table row, round, theme, composer option, command, question and credit from content/manifesto.md is present; ten ids each used once. Additions are interface text only: the contents plate's short descriptors (each a count or fact from the manifesto, such as "Seven principles"), the bar's "Now:" label and Sections list, "Current theme" marker, "Copy command" and "Copy request" buttons and their "Copied" and failure messages. Flagged so the owner can trim them if the content rule is read strictly.
- Engineering: Pass. Static HTML, CSS and JS, no build, no frameworks. No runtime requests outside the site (all requests logged in Playwright were localhost). No console errors or switcher tint warnings. Font loaded (document.fonts reported "loaded").
- System fidelity: Pass. Switcher files untouched, included with data-theme="maximalist" and ../../switcher/ paths; tinted only through --switcher-bg #ffd60a, --switcher-text #120f3d, --switcher-accent #1d1a7a, and no warning was logged.
- Distinctiveness: Pass. Tell re-scan: no gradient text, glass, glows, identical cards, fade-up on every section or hover lift on every card. Numbered markers only on the numbered principles, steps and rounds. Dark first screen justified as an ultramarine plate ground, alternating with paper and ink sheets. Habit flag: one variable grotesque plus system text could be a habit; kept because the width axis carries the concept.
- Craft: Needs work (minor). Slab and step layouts leave some uneven empty space in the brief column of the this-theme card and under shorter slabs at 1280. Motion uses transform and opacity for plates; heading registration animates text-shadow once per heading, which is paint work, acceptable for a one-time effect but not measured.

Verified: renders at 320, 360, 390, 414, 768, 1280, 1440 in Chromium (Playwright 1.66.0) over a local static server rooted at the site folder; overflow measurement; id counts; axe-core run; composer states and clipboard; hash arrival; keyboard pass of the first 16 stops and the Sections menu; reduced-motion render (plates static and settled, all eight headings registered at load); request log for external URLs.

Not verified: screen readers; touch devices; Firefox and Safari; 200% text zoom; forced colors mode (CSS hides plates and textures there, not rendered); the font fallback stack with Anybody unavailable; performance on a throttled profile; the pointer drift on the hero was exercised only in code paths, not judged visually in motion.

Assumptions: the this-theme card positions are the plan's decisions; the theme does not follow the system color scheme because its alternating grounds are the composition.

Unverified facts: none added; every fact comes from content/manifesto.md.

Suggestions beyond the deliverable: render the word textures as SVG or a background image so automated checkers stop flagging them; add a fallback font with metric overrides for Anybody.
