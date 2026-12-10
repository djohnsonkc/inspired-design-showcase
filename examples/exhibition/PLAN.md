# Plan: Drawing the World (Meridian Hall online exhibition)

Mode: Create. Policy: Creative freedom (from the brief). Ambition: Showpiece (from the brief). Unattended build: every decision below was made and recorded without confirmation.

References: the brief names none, so there is no Borrowing note. Direction comes only from the brief and the eighteen supplied maps, which I looked at one by one (contact sheets and crops rendered in `work/`).

## How it works

- One page, one job: let visitors get close to each map and understand what it showed.
- First screen: the exhibition title, a short introduction, and a map seen so close you can see the pen strokes. The idea ("each map answered the questions of its time; come close") lands before the first scroll.
- Flows:
  1. Move through: eighteen plates in date order, c. 700 to c. 1800.
  2. Examine: every plate opens a full-screen viewer (zoom and pan by wheel, drag, pinch, double-click or tap, buttons and keys). The viewer loads the full-resolution file on demand and shows the standard image meanwhile.
  3. Read: each plate carries date, title, maker, the question it answered, a short story, a plain description of what it shows, and its holding note. All real text, readable with images off.
  4. Jump: a proportional time index after the introduction, and a "Maps" button in the header that lists all eighteen from anywhere.
  5. Link in: every plate has an id (`#hereford-mappa-mundi`); `#view-<id>` opens the viewer on that map. The viewer keeps the URL in step (replaceState, no history spam).
- States: images loading (sized boxes in each map's own average tone, no layout shift; lazy below the fold); slow full-resolution load (status line "Loading full detail..." in the viewer, standard image usable meanwhile); load failure (status says so, standard image stays); zoomed in and out (zoom percentage shown; Fit button); reduced motion (no scroll-linked hero, no animated zoom); 390 px touch (pinch and drag in viewer, 44 px controls); first visit (hero) vs jump-in (header names the exhibition and the plate carries everything it needs); no JavaScript (plates still show, "Examine up close" links open the full image file).

## Concept

Three directions, from different sources:
1. **The loupe** (the subject's objects: the reading-room magnifier). Every map is shown twice: whole, and through a native-resolution detail chosen to show the hand that drew it, with a ring on the whole map showing where the loupe sits. The viewer is the reading table.
2. **The meridian of time** (process over time). Maps hung along one long horizontal time axis you travel sideways. Strong for change over time, but sideways travel fights 390 px, keyboard and reading.
3. **The questions** (the mechanism). Maps grouped by the question they answered (sky, roads, sea, world, city), not by date. Overturns the "less accurate drafts" assumption directly, but breaks the walk through time.

**Chosen: 1, the loupe**, because the brief's one unmistakable thing is "getting close to the maps, close enough to see the hand that drew them". Runner-up: 3. I take its best part, a one-line question per map in the exhibition's voice, to carry the insight. From 2 I keep a proportional time index, so the gaps between maps are visible.

How it shows:
- Composition: maps are the largest objects on the page and sit bare on the wall, sized by their own shapes (strips go full width; tall and square maps take the larger column beside a label rail).
- Typography: a scholarly serif with optical sizes; dates set large as the plate's anchor; titles of works in italic, as in catalogue practice.
- Color: a painted gallery wall, so the maps' own inks and pigments carry all the color.
- Imagery: the maps are the protagonists; type supports. One consistent treatment: no frames, no filters, no parchment textures.
- Behavior: getting closer is the interaction (scroll pull-back in the hero, loupe details, deep zoom).
- Motion language: Refined. Motion only for changes of distance (the hero pull-back, animated zoom steps). Nothing else moves.

## Signature moment

The hero opens on the centre of the Hereford Mappa Mundi at near-native resolution: ink, lettering, the circle at Jerusalem. As the visitor scrolls, the view pulls back until the whole world map is in frame (scroll-linked, never hijacked; text stays readable and static throughout). Wonder first (the hand), then insight (the whole world built around one centre). It returns through every plate as the loupe and the viewer.
- Responds to use: scroll position sets the distance; scrolling back moves closer again.
- Reduced motion: the hero is a still composition of the whole map with the native-resolution detail beside it; nothing is lost.
- No JS: the whole map with the detail, as above.

## Palette (tokens)

| Token | Value | Role |
|---|---|---|
| `--wall` | #1f3a3d | Page background: a painted gallery wall in deep verdigris. Complementary to the ochres, umbers and vermilions of the maps, so they glow without a frame. Chosen as a room, not as a UI dark mode. |
| `--wall-deep` | #172c2f | Viewer surround and header, one step darker so the map is the lightest thing. |
| `--ink` | #f1ece2 | Primary text. |
| `--ink-soft` | #c3cdca | Secondary text (maker, holding, descriptions). Over 4.5:1 on both walls. |
| `--brass` | #e6be72 | The single accent: focus rings, the loupe ring, the current index mark. Meaning: "where you are looking". |
| `--rule` | #8aa29f | Control boundaries and the time axis, at 3:1 or more. |

Single theme. The wall is the exhibition's room; a light theme would put the maps on cream, the cliche the brief rules out. `forced-colors` is respected. Saved/system preferences: not applicable (one theme), recorded as a decision.

## Type

- **Source Serif 4** (variable, optical size and weight, OFL), roman and italic. Text, headings and dates. Scholarly, made for long reading, and its display optical size gives sharp large dates and titles. Italic for map titles. Lining figures for dates.
- **Public Sans** (variable, OFL), 400 to 600. Controls and small catalogue labels only, where a plain sans reads faster at 14 to 15 px.
- Scale (rem): 0.875 labels, 1.0625 body, 1.25 question, 1.75 to 2.5 plate titles, 3 to 5.5 dates (clamped), 3 to 6.5 exhibition title.
- Budget: 3 files, about 280 KB, `font-display: swap`, the roman preloaded. Fallbacks: Georgia / "Times New Roman" with size-adjust metrics for the serif; system-ui for the sans.

## Layout

Concept: a walk along one wall, each map hung at its own size, with the wall label always on the same rail.

```
[Meridian Hall | Drawing the World              Maps (18) ]
+----------------------+-------------------------------+
| Drawing the World    |                               |
| how maps changed...  |   [ map, pulling back as you  |
| intro (<120 words)   |     scroll, sticky ]          |
+----------------------+-------------------------------+
| 700 ----|--------------|-|-|--||-|-|--|--|-----|-- 1800 |  (time index, links)
+----------------------+-------------------------------+
| c. 1300 (large)      |                               |
| Title, italic        |        whole map  (o) <- ring |
| maker                |                               |
| "Question?"          |                               |
| story                |  ( loupe )  Look closely ...  |
| What it shows ...    |  [Examine up close]           |
+----------------------+-------------------------------+
| strip maps: full-width map, label in two columns below |
```

Alignment: one label rail (left, about 22rem) and one map column; strips span both. At 390 px it recomposes: date, title and question first, then the map full width, the loupe, then story and description. The time index becomes a two-column list of dates and short titles.

## Asset strategy

Supplied maps only. Generated at build: 800 and 1600 px versions for the page (srcset), one native-resolution loupe crop per map (chosen by eye), and the supplied 2500 to 3000 px files loaded only in the viewer. All JPEG; dimensions set so nothing shifts.

## Default check

- Dark background: would I do it for another product? Often, so it is justified from the brief: a painted wall that makes these specific colors glow, at a mid-dark verdigris rather than near-black. Kept.
- Serif with italic titles: catalogue convention for works; kept with reason.
- Large dates: the exhibition is about time; dates are the real data. Kept.
- Circular loupe: from the subject's object, tied to the "see the hand" line. Kept.
- Removed: an eyebrow label above each title (Reflex), plate numbers "01, 02" (Reflex; dates already order the sequence), a parchment texture (explicitly ruled out).
- Tell scan of the plan: no gradients, no cards, no pills, no centered-everything, no fade-up reveals, no hover lifts, no `transition: all`. Meta lines use commas, not middle dots.
