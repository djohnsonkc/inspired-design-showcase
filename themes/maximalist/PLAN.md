# Plan: Maximalist theme

Skill: inspired-design, steps 1 to 4, run unattended. Mode: Create. Policy: Creative freedom for the page; the shared switcher is Strict (included unchanged, tinted only through its three properties). No references were given, so step 3 had nothing to study.

## Hierarchy, flows and states

- Single most important job: show that a dense, layered page can be built with judgment while every section stays easy to find and read.
- First screen: the title, tagline and line land at once, with a full contents plate that links to all nine other sections, so nothing needs hunting.
- Everywhere else: a slim sticky bar names the section you are in and opens a "Sections" list (non-modal, Escape closes, focus returns).
- Flows: read; jump between sections; compose and copy a brief; copy the install command; follow links to the skill and to other themes; switch themes with the shared switcher.
- Composer states, as the manifesto defines them: empty, partly filled, filled, copied, copy failed, reset. Install copy buttons get the same copied and copy failed feedback.
- Arrival by `#<id>`: every section has `scroll-margin-top` clearing the sticky bar.

## Concept

**Overprint: eight plates, one sheet.** The site's line is "Same words. Different designer." The page treats the manifesto like a print run with eight ink plates, one per designer on the site. Every layer is the manifesto's own material printed again in another ink: the title overprinted eight times, section headings with misregistered plate shadows, background textures set from the manifesto's own words (the eight dimensions, the seven principle claims, the round commits). The overload is the plates out of register; order is the plates locking into register.

- Composition: full-bleed sheets of ground color, each holding dense, gridded content; layers stack behind text, never over it.
- Typography: one variable face, Anybody, pushed across its width and weight axes. In the eight-designers section each theme's name is set at its own width and weight: same face, eight voices.
- Color: eight inks, one per theme, on three grounds (ultramarine, paper, ink black).
- Imagery: none bought or drawn; the type and texture are the images.
- Content: every word from `content/manifesto.md`; textures repeat manifesto strings and are hidden from assistive tech.
- Behavior: the title plates slide into register on arrival and drift slightly with the pointer; section headings register when they first enter view.

## Three directions

1. **Overprint (chosen).** Eight ink plates of the same words, misregistered then locked. Comes straight from "Same words. Different designer." and the eight themes; layering is literal and every layer is content.
2. **The mixing desk (runner-up).** The seven dimensions plus ambition as giant faders running the length of the page, each section a channel strip. Strong tie to principle 2, but it makes the page about one table of positions rather than the whole manifesto, and faders read as controls people would try to drag.
3. **Cabinet of specimens.** Every fact pinned as a labeled specimen in a salon-hang wall. Discarded: it is the first thing a designer reaches for when asked for maximalism, and it suits collections, not an argument read in order.

Chosen on fit: Overprint carries the "resolves into order" response directly (register = order) and keeps a normal reading order.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| ground-ultra | #1d1a7a | Main ground: opening, manifesto, eight designers, questions |
| ground-paper | #f3f0ff | Reading ground: this theme, how it works, try it |
| ground-ink | #120f3d | Dense ground: bar, evidence, install, footer; dark text on inks |
| ink-red | #ff5a4f | Cinematic plate |
| ink-yellow | #ffd60a | Swiss plate; focus ring on dark grounds |
| ink-lime | #9dff5c | Brutalist plate |
| ink-paper | #f3f0ff | Editorial plate |
| ink-pink | #ff4fa0 | Maximalist plate (this theme): current marker |
| ink-orange | #ff7a33 | Retro plate |
| ink-violet | #a98bff | Luxury plate |
| ink-cyan | #2ee6ff | Playful plate |

Why: a print run needs many inks, and eight themes give exactly eight. Each ink always carries dark ink-black text (all above 5.5:1). Ultramarine instead of near-black so the dark ground is itself a color, not a tinted black.

## Type

- Anybody (variable, wdth 50 to 150, wght 100 to 900, OFL, one 57 KB woff2): display, headings, labels, numerals. Chosen because its width axis lets one face speak in eight voices, which is the concept.
- System UI stack: reading text, tables and the composer output, at 17px and up. Reading text stays functional and fast; identity lives in display.
- Scale: title clamp(3.2rem, 14vw, 12.5rem); h2 clamp(2.2rem, 7vw, 5.5rem); h3 1.3 to 1.6rem; body 1.0625rem; small 0.9rem. Display tracking tight, small caps labels slightly open.
- Fallback for display: "Arial Black", "Segoe UI Black", system-ui, heavy weight kept.

## Layout

One sentence: full-bleed ink sheets stacked down the page, each a dense grid, with an index on the first screen and a sticky section bar, so abundance always has an address.

Why not the obvious one: a generic landing page centers a hero and stacks equal sections; here each sheet takes the shape of its content (slabs, press run, ledger, type specimen, composer, command sheet).

```
+--------------------------------------------------+
| bar: Inspired Design / Maximalist  [Sections v]  |  sticky
+--------------------------------------------------+
| OPENING (ultramarine, word texture behind)       |
|  INSPIRED   <- 8 overprinted plates + real h1    |
|  DESIGN                                          |
|  tagline / line                                  |
|  [This theme][Beliefs][Process][Tests][Eight]... |  contents plate
+--------------------------------------------------+
| THIS THEME (paper): brief | dimension meters     |
+--------------------------------------------------+
| MANIFESTO (ultra): 7 ink slabs, uneven spans     |
|  [1 ....wide....][2 ..][3 ..]                    |
|  [4 ..][5 ....wide....][6 ..] [7 ...]            |
+--------------------------------------------------+
| HOW IT WORKS (paper): 6 steps grid; ambition     |
|  table with Quiet / Balanced / Showpiece widths  |
+--------------------------------------------------+
| EVIDENCE (ink): ledger table, commit chips       |
+--------------------------------------------------+
| EIGHT DESIGNERS (ultra): 8 names, 8 widths       |
+--------------------------------------------------+
| TRY IT (paper): choices | brief output + copy    |
+--------------------------------------------------+
| INSTALL (ink) | QUESTIONS (ultra) | FOOTER (ink) |
+--------------------------------------------------+
```

Alignment: one 1240px max content width with a 12-column grid; slabs and lists break the column rhythm on purpose, edges stay on the grid. At narrow widths every grid becomes one column, rotations go flat, the ledger table becomes stacked labeled rows.

## Dimensions

- Visual richness: very high, eight inks and stacked word textures (brief).
- Motion: medium to high, plates register on arrival and follow the pointer; headings register once (brief). No ambient loops, so nothing needs a pause control.
- Dimensionality: layered depth, stacked plates and offset shadows, all flat print layers, no 3D.
- Expression: very high, one variable face pushed to its extremes.
- Information density: high, dense sheets, indexed.
- Personality: exuberant.
- Interaction: rich, pointer-responsive title, section bar, live composer, copy buttons.
- Habit check: a single variable grotesque plus system text is a pairing this skill could reach for anywhere; kept because the width axis is the concept (eight voices). Dark-ground hero is a common default; justified as ultramarine "plate" color, and the page alternates grounds.

## Ambition

Showpiece (stated in the brief). The signature moment is the centerpiece and lives in the hero.

## Signature moment

The title printed by eight plates, one per designer, arrives out of register and locks into a tight, still slightly fanned register within about 1.4 seconds; the plates then shift by depth as the pointer moves, so the visitor literally pulls the designers apart and lets them settle. The real h1 is the top plate and is readable from the first frame; nothing waits on the animation. Section headings echo it: their two plate shadows slide into register when the section first appears.

Reduced motion: the same eight layers held still in their resting fan; no arrival, no pointer drift, headings already registered.

## Theme

One designed appearance with alternating grounds; no light and dark modes, because the alternation of ultramarine, paper and ink is the composition. It does not follow the system color scheme; contrast holds on every ground. Switcher tint: background #ffd60a, text #120f3d, accent #1d1a7a (all far above the required ratios).

## Tell scan (plan)

- Dark hero with bright accents: Reflex near "near-black with one accent"; here ultramarine and eight inks with roles, justified by the print-plate concept.
- Numbered markers: used only for the seven principles and six steps, which are numbered in the source.
- Pills and chips: commit hashes are set as ink chips because they are real identifiers the ledger keys on; nowhere else.
- Gradient text, glass, glows, identical cards, fade-up on every section, hover lift: none.
- Overprint shadow on headings: decoration, kept because it is the concept repeated at section scale; contrast measured on the glyph, which stays solid.
