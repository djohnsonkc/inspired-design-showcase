# Plan: Swiss theme

Mode: Create. Policy: Creative freedom for the page; Strict for the shared switcher (included unchanged, tinted only through its three properties). References: none (the brief names none). Ambition: Balanced, stated in the brief.

## Hierarchy, flows and states

- Single most important job: see the whole argument as one ordered system and find any part of it in a glance.
- First screen: the title, tagline and line, and the index of all ten sections with their numbers. At 1100px and wider the index stays pinned in the two left columns for the whole page, with the section being read marked, so "Evidence" and "Install" are always one click away. Below 1100px the index sits directly under the opening, inside the first screen on laptops and one short scroll on phones.
- Flows: read top to bottom; jump by index; compose and copy a brief; copy the install command; follow links to the skill, the template, the condensed instructions and the other seven themes; switch theme with the shared switcher.
- States: composer empty, partly filled, filled, copied, copy failed, reset, exactly as the manifesto words them; install copy (copied, failed); arrival at `#<id>` (sections carry `scroll-margin-top`, the index marks the arrived section); grid overlay on and off; reduced motion; keyboard focus; 320px; forced colors keeps the structure (rules are borders, not backgrounds).

## Concept

**Every part has a coordinate.** The page is a measured sheet: one 12 column grid (8 at tablet, 4 at phone) that the content is actually set on. Each section has a number (1 to 10) and each item inside has a coordinate under it (principle 3.5, step 4.2, round 5.6, question 9.3), so the argument reads as one ordered system and any part can be named and found.

- Composition: an index column, then sections whose heading and body sit on fixed column lines that repeat down the page; the rhythm changes only where the content's unit changes (rows of principles, a two column run of steps, a full width evidence table).
- Typography: one grotesque family in a few sizes far apart; numbers set tabular so coordinates line up in columns.
- Color: ink on paper, plus one construction blue that marks only structure (the grid, the current position, focus).
- Imagery: none. The grid is the image.
- Content: the manifesto's own numbering (seven principles, six steps, six rounds, five questions) becomes the coordinate system; no new copy beyond control labels.
- Behavior: the reader can switch on the construction grid and check every edge for themselves.
- Motion language: low and functional. Lines draw, markers slide, outputs cross fade; nothing moves on its own.
- Asset strategy: no images, no font files; every pixel is CSS and text.

## Three directions

1. **Every part has a coordinate (chosen).** Numbered sections and sub coordinates on a strict grid, a pinned index, and a "Show the grid" switch that overlays the construction columns. Fits the job directly: the structure is the navigation, and the overlay lets a skeptical reader verify the grid is followed.
2. **Timetable (runner-up).** The manifesto set like a transit timetable: rows of stops (steps, rounds) read across columns of times and outcomes. Strong for the evidence table and the six steps, and scanning is fast, but it forces principles and questions into a schedule they do not have, and it drifts toward costume.
3. **Specimen sheet.** Each section a typographic specimen of one size and weight from the scale, so the type scale itself is the structure. Distinctive, but it ranks type above the argument's order, and the reader's job (find any part) gets slower.

Discarded first reach: a centered landing page with a big headline, three feature cards and a red accent poster pastiche. It is what the brief says it must not become.

Choice: 1, on fit to "find any part of it in a glance" and "a grid that is announced but not actually followed" (the overlay proves it). Runner-up: 2.

## Palette

| Token | Value | Role | Why |
|---|---|---|---|
| `--paper` | `#fafaf8` | Page | Barely warm white: precise but not cold, without the cream tell |
| `--ink` | `#121417` | Text, rules that separate sections, control borders | Maximum clarity; rules at 3:1 or more where they are UI boundaries |
| `--ink-2` | `#50565e` | Secondary text, coordinates | 7:1 on paper |
| `--rule` | `#c8ccd2` | Hairlines inside groups (decorative separation only) | Quiet structure |
| `--blue` | `#0a5bc4` | Construction blue: current index marker, focus ring, selected radio, links on hover | 6:1 on paper; one meaning: structure and position |
| `--guide` | `rgb(10 91 196 / 0.09)` with `#0a5bc4` edges at 35% | Grid overlay columns | Construction lines, the way layout guides are drawn on a sheet and never printed |

Why: the theme's subject is order; a neutral sheet plus one color that only ever means "structure" lets readers learn that meaning once. No red: the signal red of period posters is the pastiche the brief forbids.

Switcher tint: `--switcher-bg: #121417`, `--switcher-text: #fafaf8`, `--switcher-accent: #8fc1ff` (all well above the contract ratios).

## Type

- Family: the platform's UI grotesque (`system-ui`, which is Segoe UI on Windows, SF Pro on Apple, Roboto on Android) for everything; `ui-monospace` stack only for commands, the brief output and commit hashes, where character by character reading is the function.
- Why: the identity lives in the grid and the scale, not a face, so a present day grotesque keeps it current instead of a 1960s costume, costs no bytes and makes no network request. Fonts are not bundled; no font download was permitted in this build.
- Weights: 400 and 650 (bold for claims and headings). Scale, far apart: 13 (coordinates, labels), 17 (body), 22 (claims, step names), 34 to 44 (section headings), 56 to 176 (title). Tabular numerals everywhere numbers sit in columns. Tight tracking only on the title and headings.

## Layout

One sentence: a 12 column sheet with a pinned index in columns 1 and 2 and every section set on the same three lines (column 3 for the coordinate and heading, column 6 for the body, column 12 for the edge), broken only where the content is wider (steps, evidence).

Why not the obvious one: a centered single column would hide the structure the brief wants felt; cards would announce a grid without using it.

```
1   2 | 3   4   5 | 6   7   8   9  10  11  12
------+-----------+---------------------------
INSPIRED DESIGN (cols 1-12, display size)
                  | tagline / line   [Show the grid]
------+-----------+---------------------------
INDEX | 2 This    | Theme  Swiss
1 ... |   theme   | Brief  ...
2 ... |           | Dimensions table
3 ... | 3 What the| 3.1 claim        paragraph
4 ... |   skill   | 3.2 claim        paragraph
5 ... |   believes|
(pin) | 4 From brief to hand-off           intro
      | 4.1 step     4.2 step  (two runs of 5 cols)
      | 5 How it was tested
      | Round | Question         | Result  (full 10 cols)
      | 6 Eight designers: 4 x 2 links
      | 7 Write a brief: choices | output
      | 8 Install  9 Questions  10 Footer
```

Alignment: left aligned throughout, ragged right; every block starts on a column line. Tablet: 8 columns, index under the opening as a two column list, headings above bodies. Phone: 4 columns, everything stacks on column 1, table rows reshape into labelled stacks, steps into a single run.

## Dimensions

- Visual richness: low to medium, ink, one blue and rules only. From the brief.
- Motion: low, functional transitions plus one drawn overlay. From the brief.
- Dimensionality: flat, no shadows (the switcher keeps its own). From the brief.
- Expression: medium, through the type scale and visible grid. From the brief.
- Density: medium, dense tables and lists inside generous section spacing. From the brief.
- Personality: reserved. From the brief.
- Interaction: standard, plus one overlay switch. From the brief.

Habit check: system-ui is a default face; justified above (identity lives in the grid; no download permitted). Off white plus ink is common; justified as the sheet the concept needs, kept off cream.

## Ambition

Balanced (stated in the brief). The signature moment is noticed; transitions cover the composer output, the copy buttons and the index marker.

## Signature moment

**Show the grid.** A switch at the top of the index ("Show the grid") draws the construction columns down over the whole page, numbered 1 to 12 (8, 4 at smaller widths), in construction blue. Every heading, coordinate, table column and composer edge visibly lands on a line. Source: the brief's demand that the grid be followed, not announced, and readers who "will notice any misalignment". It responds to use (on, off, follows resize and reflows to 8 and 4 columns) and stays on while scrolling so the reader can audit any section. Columns draw from the top in a 25ms left to right stagger over 360ms; off fades in 160ms.

Reduced motion: the columns appear and disappear instantly; the overlay is otherwise identical. Content is never hidden or delayed by it; it ignores the pointer.

## Theme

Light only. The concept is a printed sheet with construction lines; a dark version would need its own system and the brief does not ask for one. The page sets `color-scheme: light`. Forced colors: rules are borders and remain; the overlay uses `CanvasText` edges.

## Tell scan (plan)

- Numbered markers: used, because the content is numbered in the source and the numbers are the navigation. Justified.
- Tracked caps eyebrow above every heading: not used; coordinates are tabular numerals in sentence case.
- Hairline rules and zero radius (newspaper pastiche risk): rules carry grouping in tables and lists; zero radius matches a measured sheet. Justified by the grid concept; no columns of justified newsprint.
- Identical cards, three column features, gradients, glows, arrows on links, middle dot meta: none.
- Monospace: only for commands, the brief and commit hashes (function, not decoration).
- Fade up on scroll: none.
- Every section same rhythm: varied on purpose (rows, two runs, full width table, two column composer).
