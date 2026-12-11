# Plan: Cinematic theme

Built unattended with the inspired-design skill. Mode: Create. Policy: Creative freedom for the page; Strict for the shared switcher (used unchanged, tinted only through its three properties). No references (the brief names none).

## Job and hierarchy

- Single most important job: within the first screen, show that this is a design skill with no house style, then carry the visitor through the story to the install command.
- First screen: the title, the tagline and "Same words. Different designer." are all set in the first frame, as real text, from first paint. Nothing waits on motion.
- Flows: read in order; jump to any scene from the scene strip at the top; compose and copy a brief; copy the install command; follow links to the skill and the other themes; switch themes with the shared switcher.
- States: composer empty, partly filled, filled, copied, copy failed, reset (exactly as the manifesto defines them); install copy (copied, copy failed); arrival at `#<id>`; first visit; mobile; reduced motion; no JavaScript; keyboard focus.

## Three directions

1. **Ten scenes under one projector (chosen).** The manifesto is a film in ten scenes. The page is a darkened house; the words are the cast; one key light, the projector, finds each line as it reaches the screen. Every section carries a scene slate (scene number and title), a running scene strip shows where you are, and the footer is the end credits. Composition: one subject per frame, large title-card type, wide dark negative space. Behavior: scroll-linked light and staging, one pinned opening and one panning storyboard.
2. **The shooting script (runner-up).** The page is a screenplay: slug lines for scene headings, action lines for paragraphs, the composer as a scene the reader writes. Strong link to "the words are the cast" and to writing a brief, but it is mostly a typographic costume and gives motion little to do; the brief asks for scroll-driven choreography.
3. **The contact sheet.** Each section is a strip of frames that develops as you scroll, like film coming out of the tray. Distinct, but it hides content behind a reveal metaphor and fights the "readable from first paint" rule.

Chosen on fit: direction 1 serves "the words themselves are the cast, staged scene by scene" most directly and gives motion a job (lighting and staging) without hiding any text. The runner-up was rejected because its motion would be decoration on a typographic idea.

## Concept

"Ten scenes under one projector." Composition: one focal subject per frame, staged in a dark house. Typography: title-card serif for the cast (headings, claims), a quiet system sans for everything people read or use. Color: the dark of an auditorium and the warm white of projected light, with one tungsten amber for anything you can act on. Imagery: none; the light is the only image, drawn in CSS. Content: every word from the manifesto, nothing added except control labels the tasks need. Behavior: the key light travels with your scroll and lands on the line in focus.

## Palette

| Token | Value | Role | Why |
|---|---|---|---|
| `--house` | `#110f0e` | Page background | The darkened auditorium. Dark is the concept here (projected light needs a dark room), not a default. Warm, not blue-tinted, so the projected white reads as tungsten light. |
| `--screen` | `#f3ede2` | Main text | Projected light on the screen. About 17:1 on the house. |
| `--dim` | `#b8afa2` | Secondary text | The spill outside the beam. About 9:1. |
| `--lamp` | `#f2a945` | Links, focus, chosen options, primary buttons | The tungsten lamp: the one color that means "you can act on this". About 9.5:1 on the house. |
| `--stage` | `#1d1916` | Code blocks, composer output, table rows | A lit floor plane, one step up from the house. |
| `--rule` | `#5f564c` | Control boundaries | At least 3:1 against the house for input edges. |
| beam | `rgba(255,232,196,.0x)` | Decorative light | Background only, behind text, so it never lowers text contrast. |

Switcher tint: `--switcher-bg #f3ede2`, `--switcher-text #110f0e`, `--switcher-accent #8a4a00`, so the instrument reads as a lit plate against the dark house.

## Type

- Display (headings, claims, cast list): `"Iowan Old Style", "Palatino Linotype", Palatino, "URW Palladio L", "Book Antiqua", P052, Georgia, serif`, regular and italic only for the opening line. Reason: classic film title cards were set in book serifs; a widely installed Palatino-class stack keeps that quality on Windows, macOS and most Linux without any download, so the first screen costs zero font bytes.
- Text and controls: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`, 400 and 650. Reason: everything people read at length or operate should be fast and familiar.
- Code: `ui-monospace, "Cascadia Mono", Menlo, Consolas, monospace`, only for commands and the composed brief (functional, not decorative).
- Scale: few sizes far apart. Title `clamp(3rem, 13vw, 10rem)`, scene headings `clamp(2.2rem, 7vw, 5rem)`, claims `clamp(1.6rem, 4.2vw, 3rem)`, body 1.0625rem, small 0.875rem.
- Font sourcing: no bundled fonts; cross-platform stacks only. Identity relies on size and staging, which survive any fallback.

## Layout

One sentence: each section is a scene with a slate on the left edge and one subject lit in the frame, rather than the expected hero plus feature-card grid.

```
+----------------------------------------------------+
| [skip]            scene strip: 1 2 3 4 5 6 7 8 9 10 |
|                                                    |
|  SCENE 1                                           |
|  Inspired                                          |
|  Design                     (key light pool)       |
|  Grounded in UX. Elevated by design intelligence.  |
|                                                    |
|  Same words. Different designer.                   |
+----------------------------------------------------+
| SCENE 3 | What the skill believes                  |
|         | 1  Claim in title-card serif             |
|         |    paragraph in sans                     |
|         | 2  ...                                   |
+----------------------------------------------------+
| SCENE 4 | storyboard: [1][2][3][4][5][6] -> pans    |
+----------------------------------------------------+
| SCENE 7 | composer: choices  |  your brief         |
+----------------------------------------------------+
| END CREDITS (footer)                               |
| [switcher]                                         |
+----------------------------------------------------+
```

Alignment: one left text edge for slates; content column of up to 72rem; reading measure held to about 64ch. Narrow widths: slate moves above the heading; storyboard becomes a vertical list; table rows become stacked blocks.

## Dimensions

- Visual richness: high, through light and scale rather than imagery.
- Motion: high, scroll-linked and choreographed (opening pin, travelling key light, panning storyboard).
- Dimensionality: layered depth: light pool behind, cast in front, title receding into the house.
- Expression: high in display type and staging; plain in anything you operate.
- Density: low per scene.
- Personality: confident, dramatic.
- Interaction: scroll-led, plus the composer and copy buttons.

Habit check: a dark page with a warm accent is close to the "near-black with one accent" tell. Kept, because the concept is a projected film in a dark room, and the accent is tungsten amber with one meaning (actionable). A Palatino-class serif headline is also near a common default; kept because title cards are the subject's own typographic tradition, and it is on dark, not cream.

## Ambition

Showpiece (stated in the brief). The signature moment is the centerpiece and lives in the hero.

## Signature moment

The opening is a pinned shot (about 1.8 screens of scroll). At the first frame the title, tagline and line are all readable. As you scroll, the title recedes into the dark house, the key light travels down from the title to "Same words. Different designer.", and the line steps forward to fill the frame: the hand-off into the story. After that, every scene's slate slides into register and its light pool brightens as the scene reaches the center of the viewport; in scene 4 the six process steps pan past as a storyboard tied to scroll.

Source in the subject's world: a projector light finding the actor; the brief's "the words themselves are the cast".

How it responds: scroll-linked, so it moves at the visitor's speed and direction, reverses when they scroll back, and stops when they stop. Never hijacks scrolling; only `transform` and `opacity` of decorative layers are animated. Budget: no images, no fonts, under 30 KB of CSS and JS; one passive scroll listener with one requestAnimationFrame per frame.

Reduced motion: no pinning, no panning, no transforms. Each section is a still frame in the same order, with the light pools fixed in place, the storyboard as a vertical list and the opening as one composed title card. Nothing is hidden. Without JavaScript the page is the same static version.

## Theme

Dark only. The concept is a film projected in a dark room; a light theme would be a different design. The switcher handles theme changes between designs. Print: black on white, light removed.

## Tell scan

- Gradient hero, glowing blobs: the light pool is a radial gradient. Kept: it is the projector light the concept is built on, sits behind text, and is the only image.
- Near-black with one accent: justified above (auditorium and tungsten lamp).
- Fade-up on every section: avoided. Scenes do not fade; text is never at reduced opacity. Only slates and light move.
- Parallax or cinematic scroll by default: the brief explicitly asks for it.
- Numbered markers on non-sequence: scene numbers and step numbers are real sequences; principles are numbered in the source.
- Tracked caps eyebrow above every heading: the scene slate is one per section and carries information (position in the story, also a navigation target). Kept, with a reason.
- Identical cards: none; each section has its own form (title card, notes, claims, storyboard, table, cast list, composer, code, credits).
- Arrows on links: none.
- Middle dots: none.
