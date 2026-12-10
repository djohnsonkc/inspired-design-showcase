# Plan: "Walking", a reading page for Commonplace Editions

Mode: Create. Policy: Creative freedom (from the brief). Deliverable: production page, one direction. Ambition: Quiet (stated in the brief). Inspiration references: none given, so there is no Borrowing note.

## Hierarchy and first screen
- One job: read the essay and return to your place. The essay itself is the primary content; there is no call to action to compete with it.
- First screen, top to bottom: a thin reading bar, the publisher line, the title, author, first publication, reading time, then the first paragraph. At 390 px the first lines of the essay are visible without scrolling.
- Secondary, always one tap away: time left, landmarks, text settings.

## Flows and states
- Start reading: no gate, no dialog. Scroll.
- Progress: words read over total words (12,114), shown as "N min left" in the bar (230 words a minute) and as the route line.
- Leave and return: the first paragraph in the top part of the viewport is saved to localStorage as you read and on page hide. On return, a quiet note under the title offers "Continue where I stopped" (primary) or "Start from the beginning". The paragraph you stopped at is marked and receives focus.
- Finished: reaching the last paragraph records it; the next visit says so and the essay starts at the top.
- Arriving at a paragraph link (#p40): honour the link, no note.
- Storage unavailable: everything works for the visit; the settings panel says the browser is not keeping your place and suggests copying the paragraph link.
- No JavaScript: the full text, title, meta and landmark links are plain HTML; controls are not shown.
- Text size: five steps, saved. Theme: Match device (default), Light, Dark, saved.
- Reduced motion: no smooth scrolling, no panel fade. Print: text only, black on white, no controls.
- Mobile at 390 px, 200 percent zoom, 1280 px.

## Concept
Three directions:
1. **The route** (the subject's process over time). Reading is a walk: progress is distance along a path, the essay's own turning points are landmarks on it, and the path's colour moves from afternoon to evening because the essay sets out in the afternoon and ends in a meadow at sunset. Chosen.
2. **The commonplace book** (objects and materials; the publisher's name). The page as a book you copy passages into. Runner-up idea rejected: it adds a keeping feature the brief did not ask for and invites interruption.
3. **Four sittings** (the mechanism: Thoreau's "four hours a day"). The essay split into suggested sittings with stopping points. Runner-up: it fits readers who come back in more than one sitting, but it imposes a structure the essay does not have. Its useful part, telling people how long is left, is kept in the route.

How the route shows:
- Composition: one reading column; the route runs down the left margin on wide screens and as a hairline under the bar on narrow ones.
- Typography: one reading face, set for long reading; the title uses the face's large optical size.
- Colour: pale overcast paper, dark green-black ink; the only warm colour is the evening end of the route.
- Content: landmark labels are Thoreau's own words, and the page says the landmarks were added by the editors because the essay has no sections.
- Behaviour: the route fills as you read; passed landmarks fill in. Nothing else moves.
- Assets: no imagery. The text is the material.

## Palette (tokens)
| Token | Light | Dark (dusk) | Role |
|---|---|---|---|
| --paper | #f3f4ef | #1b212a | page background, an overcast field, not cream |
| --ink | #1e2520 | #e5e2d8 | essay text |
| --ink-soft | #4b5650 | #a7afb8 | meta, labels |
| --rule | #c8cdc5 | #3a4350 | route track, hairlines (decorative) |
| --moss | #34563f | #9dc6a8 | links, focus, controls |
| --afternoon | #4d6e58 | #8db99a | start of the route |
| --evening | #95560f | #e8b35e | end of the route; the essay's sunset |
Why: the essay is out of doors in grey New England weather, and readers read in the evening. Dark mode is a deliberate dusk slate, not a tinted black. Every text pair and the route against paper is checked to AA.

## Type
- Literata (variable, OFL), self-hosted woff2: latin roman, latin italic, greek roman (for "Κόσμος"). Budget: 3 files, about 265 KB, font-display swap, fallback Georgia with metric overrides, then serif. A typeface designed for long reading on screens; its optical size axis lets the title be refined and the body sturdy.
- Body: 1.1875rem desktop, 1.125rem phone, line height 1.62, measure at most 36em (about 66 characters). Verse: same face, indented as in the source.
- Title: Literata at the large optical size, about 4.5rem desktop, 3rem phone, weight 380, tight tracking.
- Controls and bar: the device's sans (system-ui stack), 0.875 to 1rem. The essay is in Literata; the controls belong to the device and should recede.

## Layout
Concept: a single column of text with the route in the left margin, everything aligned to the text column's left edge.

```
1280                                         390
+-------------------------------------------+  +----------------------+
| Walking, Thoreau     43 min left  [Text]   |  | Walking  43 min [L][T]|
|                                            |  |======-----------------|
|   route   | Commonplace Editions...       |  | Commonplace Editions |
|    o A    | Walking                        |  | Walking              |
|    |      | Henry David Thoreau            |  | Henry David Thoreau  |
|    o B    | Atlantic Monthly, June 1862.   |  | ...About 55 min      |
|    |      | About 55 minutes, 12,114 words |  |                      |
|    o C    |                                |  | I wish to speak a    |
|    :      | I wish to speak a word for ... |  | word for Nature...   |
+-------------------------------------------+  +----------------------+
```
Wide (1180 px and up): route is a fixed nav of landmark links in the left margin. Narrow: the same nav opens from a "Landmarks" button as a non-modal panel. No JS: the nav sits as a plain list after the meta.

## Signature moment
The route: a path in the margin that fills as you read, colour moving from afternoon green to evening amber, arriving at "A November sunset", the essay's last landmark. It comes from the essay's own arc, responds only to reading, and has no animation, so reduced motion needs no separate version.

## Theme
Initial appearance follows the device (prefers-color-scheme). A saved choice overrides it and is applied before first paint. Reason: the brief asks to respect system preference; evening readers often use dark.

## Default check (would I make this choice for another product?)
- Cream paper with a serif and terracotta accent: avoided; paper is cool overcast grey-green and the warm colour is reserved for one meaning (evening, progress).
- Centered everything: the column is the only centered mass; title and meta are left aligned to it.
- Sticky bar: kept because time left and settings must be reachable mid-essay; it is 44 px, text only, no logo.
- Eyebrow label, middle-dot meta, arrows on links, cards, numbered markers: not used. Meta is written as sentences.
- Paragraph numbers in the margin: considered, dropped; links to paragraphs exist as ids without visual noise.
