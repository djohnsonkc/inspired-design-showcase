# Hand-off: Cinematic theme

Built unattended with the inspired-design skill. Concept: "Ten scenes under one projector": the manifesto is a film in ten scenes in a dark house, and one key light finds each line as you scroll. See `PLAN.md` for the directions, palette, type, layout and tell scan.

## Decisions traced to the brief

- "The words themselves are the cast": no imagery; display type is the image, and a CSS light pool behind each scene is the only visual material.
- "Explicitly cinematic, Showpiece": the opening is a pinned shot (about 1.85 screens) where the title recedes, the light travels down and "Same words. Different designer." steps forward; scene slates and light pools respond to scroll position; on wide screens the six process steps pan past as a storyboard tied to scroll.
- "Content and controls usable immediately, first screen fast": all text is real HTML, visible at full contrast from first paint; motion moves only decorative layers and positions, never text opacity. No fonts or images are downloaded.
- "Never hijack scrolling": scroll-linked only, at the visitor's speed and direction, with `position: sticky`; no wheel or touch interception.
- "Full reduced-motion version": with `prefers-reduced-motion: reduce` (or without JavaScript) there is no pinning, panning or transform; the same scenes in the same order.

## Quality gate

- Purpose: Pass. Title, tagline and "Same words. Different designer." on the first screen at 320, 768, 1280 and 1920 (screenshots), with motion on and with reduced motion.
- Hierarchy: Pass. Squint test on the 1280 and 320 renders: title, then the amber line, then the scene strip.
- Composition: Pass. One left edge for slates and headings; recomposed at narrow widths (claims stack, evidence table becomes labeled blocks, composer and install routes single column). Inspected at 320 and 1280 scroll positions.
- Affordance: Pass. Amber is used only for actionable things and the current marker; one primary button style (Copy brief, Copy command). Small issue: the amber also colors the opening line and claim numbers, which are not interactive; they are display type, not underlined, and read as type in the render.
- Workflow: Pass. Composer verified in Chromium: empty text and disabled copy; partial "Still to pick: an audience, an ambition."; filled brief matches the manifesto example exactly; copy writes the brief to the clipboard, button reads "Copied" and returns to "Copy brief" after 2 seconds, status region announces it; forced clipboard failure shows "Could not copy. Select the brief and copy it yourself." and selects the brief; Start over returns to empty. Install copy button uses the same code path (not separately clicked in the test).
- Accessibility: Needs work (partial verification). Keyboard pass done: Tab order is skip link, ten scene links, eight theme links, the three radio groups, Start over, template link, Copy command, the two GitHub links, then the switcher; every stop showed a visible outline. No automated accessibility checker was run (none installed; only Playwright was allowed). Contrast computed from the palette, not measured on renders: text about 17:1, secondary about 9:1, amber about 9.5:1, control borders `#6b6156` about 3.1:1. Screen reader not tested. 200% text zoom not tested.
- Responsiveness: Pass. No horizontal overflow at 320, 768, 1280, 1920 (scrollWidth equals viewport) with motion on and off. Touch targets: scene links 28 by 32px (meets 24px minimum, below the 44px aim); other controls at least 44px tall.
- Content: Pass, by reading against `content/manifesto.md`. All ten sections, seven principles, six steps, ambition table, six evidence rows, eight themes, composer options and states, install routes, five questions and footer present. Added text, all UI labels: "Skip to the manifesto", the scene strip labels, "Scene 1" to "Scene 10" slates (hidden from screen readers), "Current theme", "Copy command" and its copied or failed messages, a visually hidden "Credits" heading. No em dashes in any source file (checked by script).
- Engineering: Pass. No console errors or warnings; zero requests outside the local server at all widths. Each of the ten ids appears once; opening `#<id>` puts the section top at the strip height (44px) for every id except `#footer`, which lands as far as the page can scroll. Switcher included unchanged with `data-theme="cinematic"`, present in the DOM, bottom-left, 96px clear space below the last content.
- System fidelity: Pass. Switcher files untouched; tinted only through `--switcher-bg`, `--switcher-text`, `--switcher-accent` (no tint rejection warning in the console).
- Distinctiveness: Pass with stated reasons. Dark page plus one warm accent and a Palatino-class serif are near common tells; both are justified in the plan by the projector concept. Light pool gradients are the concept's light, not decoration.
- Craft: Pass for what was rendered. Fixed during the gate: horizontal overflow from the light pools; the opening slate overlapping the receding title; a hard edge on the claim light; the tagline wrapping too early.

## Verified

Rendered in Chromium (Playwright 1.66.0) through a local static server: first screen at 320, 768, 1280, 1920 with motion and with reduced motion; eleven scroll positions at 320 and 1280 in both modes; composer states; clipboard success and forced failure; keyboard tab order and focus outlines; hash landing for all ten ids; overflow; external requests; console errors.

## Not verified

- Motion smoothness and frame rate (only still frames at scroll positions were inspected); scroll-linked behavior on real touch devices and in Safari or Firefox.
- Automated accessibility audit, screen reader, 200% text zoom, forced colors.
- Font fallback on macOS and Linux: rendered only on Windows (Palatino Linotype).
- Throttled-network load metrics (no fonts or images, so the first screen is HTML plus about 25 KB of CSS and JS, but not measured).
- Measured contrast on rendered pixels (ratios computed from token values).

## Assumptions

- Dark only, as the concept requires; the switcher handles moving between designs.
- The storyboard pan runs only at 900px and wider; narrower screens get a vertical list, because a pan on a phone would push text off screen.

## Suggestions beyond the deliverable

- Run axe-core on the page and test with a screen reader before publishing.
