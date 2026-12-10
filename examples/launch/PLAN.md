# Plan: Tessel Arc launch page

Mode: Create. Policy: Creative freedom (from the brief). Ambition: Showpiece (stated in the brief). Deliverable: production page, plain HTML, CSS and JavaScript, no build step, no runtime network requests.

Unattended build: no questions asked. Decisions below are recorded instead of confirmed.

## Context (step 1)
- Who: people who care about sound, mostly on phones from a social or ad link. Short attention first (how it looks and feels), then careful comparison (battery, noise cancelling, comfort, price).
- Job: make visitors want the Tessel Arc and pre-order it.
- Wrong expectation to overturn: "another identical headphone page with inflated claims". Answer: plain, exact numbers from the brief, no superlatives, the page says it is a design example.
- No references were given, so there is no Borrowing note. Nothing is imported from outside the brief.

## How it works first
- First screen (390 px and 1280 px): product name, tagline, product photo, $349, "Pre-order" button, ship date. Header keeps a compact "Pre-order, $349" button visible on scroll.
- Flows: discover (hero) -> see every angle (angle viewer) -> understand quiet (noise cancelling modes) -> comfort, battery, box -> all specs in one table -> pre-order panel.
- Pre-order: checkout is out of scope. The button opens a small modal dialog saying so honestly (fictional product, design example), with the order summary and a close button. No fake success. Focus moves in, is contained, Escape closes, focus returns.
- States: first load entrance; reduced motion (everything still, all content present); images not yet loaded (chalk surface with fixed aspect ratio, no shift, alt text); video unavailable (poster still stays, modes still change the scene, a line of text says the clip could not play); video paused (explicit pause/play button, paused by default under reduced motion or save-data); 390 px layout recomposed, not shrunk; no JavaScript (all angles shown as a scrollable strip, video controls hidden, content intact).

## Divergence (three directions)
1. **The room going quiet** (mechanism). The page shows noise as many restless lines, and silence as one still line. On arrival the lines settle into a single hairline that becomes the divider under the headline. Later, a noise cancelling control lets people switch the room (the supplied sound-wave clip) between Off, Transparency and Noise cancelling, and watch it fall still.
2. **Chalk** (material). A tactile page about the matte white finish: embossed surfaces, soft cast shadows, photos as objects on a table. Calm but risks generic white minimalism, and does not say "silence".
3. **Thirty-eight hours** (time). The page as one long listening day, sections pinned to hours on a timeline. Not the obvious metaphor, but it ranks battery above how the product looks and feels, which the brief puts first.

Chosen: 1. It is the brief's "one thing" (the feeling of silence arriving) made literal and usable, and it also demonstrates the product's main feature. Runner-up: 2, whose matte, tactile surface treatment is folded into 1 as the material language.

## Concept in each avenue
- Composition: wide, quiet chalk fields with one dominant object per section; pacing goes peak (hero) -> dense (angles) -> peak (quiet) -> steady (comfort, battery, box) -> dense (specs) -> resolution (pre-order).
- Typography: one family, Bricolage Grotesque (OFL, variable: weight, width, optical size), self-hosted. Display set large, light (300) and narrow (width 80): bold by scale, not by weight ("bold but not loud"). Body at optical size 14, regular 400, 17 to 18 px. Labels 500. Tabular figures for all numbers. Fallback: system-ui sans with size-adjust.
- Color: monochrome, taken from the product. Chalk #F2F0EC (page), Paper #FFFFFF (photo stage), Ink #1B1C1E (text, primary button, the still line), Graphite #55545A (secondary text, 7:1 on chalk), Mist #D9D6D0 (hairlines, decorative), Room #C9C6C0 (noise lines). The only saturated color on the page comes from the photographs (skin, books). Reason: one finish, Chalk, shown in every photo; a hue accent would compete with the product and make it louder.
- Imagery: product photos are multiplied onto the chalk surface so the white studio sweep disappears and the object sits on the page ("the room disappears" as a visual treatment). People photos stay framed, as evidence of fit. Motion clip is used only as "the room".
- Behavior: noise settles once on arrival (about 2.4 s, content readable from the first frame); pointer or touch on the hero stirs the lines slightly and they settle again; noise cancelling control crossfades the room.

## Layout
One sentence: a sequence of chalk "rooms", each with a single dominant object, joined by the still line.

```
1280                                         390
[Tessel Audio] Look Quiet Comfort Specs [Pre-order $349]   [Tessel Audio] [Pre-order $349]
+-----------------------+---------------------+   Tessel Arc
| Tessel Arc            |                     |   Hear the room
| Hear the room         |    product photo    |   disappear.
| disappear.            |  (three-quarter)    |   [ photo        ]
|~~~~~~~~~ noise -> one still line ~~~~~~~~~~~|   ~~~~ line ~~~~
| $349  Pre-order  Ships March 2027           |   $349 [Pre-order]
+---------------------------------------------+
| Look: big stage | angle list (5 buttons)    |   stage, then 5 thumbs row
| Quiet: the room (video) + 3-mode control    |   video, control below
| Comfort: portraits + cushion detail + copy  |   stacked, portrait first
| Battery: 38 h figure, bar, books photo      |   figure, bar, photo
| In the box: case photo + list               |
| Specs: one two-column table                 |   single column rows
| Pre-order panel                             |
```
Alignment: a 12-column grid, max content 1200 px, two shared edges (content left, column 7); breaks only for the full-bleed room clip.

## Signature moment
"Silence arriving": on first load, a band of restless lines between the headline and the price settles into one hairline. It comes from noise cancelling itself. It responds to use: moving a pointer or finger over it stirs the lines, which settle again. Reduced motion: the still line is drawn at once and does not react. Supported by the second moment, the noise cancelling control over the room clip.

## Theme
Light only. Every photo is a white studio shot of a white product, and the brief has one finish (Chalk). A dark theme would frame white sweeps in dark boxes. Decision recorded; no theme switch.

## Motion language
- Entrance (once per session; a short version on return): headline, photo and price appear together, the lines settle over 2.4 s. Nothing waits on it.
- Transitions: angle viewer crossfade 280 ms; noise cancelling mode crossfade 700 ms (slow on purpose: silence arrives, it does not cut).
- Video: plays muted only when on screen, pauses off screen; visible Pause button; not autoplayed under reduced motion or save-data.
- No scroll-triggered reveals, no parallax, no hover lifts.

## Asset strategy
Supplied photos only, resized to 800 and 1600 px WebP with JPEG fallback; the clip re-encoded at 720p (about 0.9 MB) with a still poster. Hero image eager with high priority; the rest lazy. Font: one variable WOFF2 subset, about 116 KB, preloaded, font-display swap.

## Default check (would I make this for another product?)
- Monochrome palette: justified from the single Chalk finish and white photos; otherwise it would be generic minimalism, so identity is carried by the signature line and display type.
- Big light condensed headline: from "bold but not loud". Kept.
- Two-column hero (text left, photo right): the obvious layout. Changed: the noise band runs across the full width under both, so the hero reads as one scene rather than two halves, and on 390 px the photo sits between headline and price.
- Angle list: buttons with names, not numbered markers (not a sequence).
- Section headings: no tracked caps eyebrows; plain headings.
- Specs: a table, not cards.

## Tell scan (plan)
Floor: none planned; watch contrast of Graphite and text over the clip (clip is light, text is Ink). Reflex: monochrome white page is close to generic minimalism, answered by the signature moment and the room control. Avoided: gradients, glass, identical cards, three-feature grid, stat hero, eyebrows, fade-up on scroll, arrows on every link, urgency. Finish: curly quotes, non-breaking spaces between values and units, tabular figures, balanced headings.
