# Plan: Systems theme

Skill: inspired-design. Unattended build: decisions below were made and recorded without confirmation.

## Context and authority

- Mode: Create. Policy: Creative freedom (stated in the brief). Ambition: Balanced (stated in the brief).
- Audience: software engineers and technical leads, on a desktop with a terminal nearby, scanning for what it does, how the process runs, install commands and compatibility.
- One job: understand how the skill works and install it within a minute.
- Wrong expectation to overturn: "a prompt that makes things look nicer". The page shows a structured process whose stages take parameters (mode, policy, ambition) and end in an ordered gate with three reported results.
- References: none supplied. No borrowing note; nothing was looked at.
- Content: every section of `content/site-content.md`, verbatim facts. Headings lightly paraphrased only where noted below.

## Hierarchy, flows and states

- First screen (1280): title, tagline, the introduction text, and a quick install block with the recommended command and a copy button, plus one-step links to all install methods and compatibility. Top bar carries the theme switcher, then Examples, Comparison and Skill repository.
- Flows: scan the process (how-it-works, then its parameter tables); copy a command for the reader's platform; read compatibility status by glyph and word; go to examples or the comparison; switch theme.
- States: fragment arrival (nothing hidden; `scroll-padding-top` clears the sticky bar); JavaScript off (all content visible, copy buttons absent, page nav shown open, switcher links work); storage unavailable (try/catch, navigation continues); 390 px (rail becomes a disclosure in the sticky bar, tables stay real tables and wrap); reduced motion (marker jumps, no view transition movement); copy success ("Copied") and failure ("Copy failed. Select the command and copy it manually." with the text selected), both announced in a live region; tables at narrow widths fit 358 px with wrapping cells.

## Concept

Three directions, each from a different source:

1. Mechanism (chosen): **the process as a pipeline with parameters.** Six stages on one wire; the modes, policies, ambition and quality tables are drawn as the parameters of the stages that take them (stage 1 mode, stage 2 policy, stage 4 ambition, stage 6 gate). Every mapping is stated in the content itself.
2. Document form (runner-up): a technical specification with numbered clauses and a clause index. Clear, but it describes the structure rather than showing it, which is the README problem the brief names.
3. Terminal / man page: the first obvious metaphor for engineers. Rejected: it reads as costume, and monospaced prose slows scanning.

Chosen on fit: the brief says "the process and its rules read as a system an engineer could reason about". A pipeline with typed parameters is how engineers already reason about systems.

How it shows:
- Composition: a persistent left rail that *is* the pipeline: overview group, six stages with their parameter sections attached by a short branch, then Use (install, compatibility) and Evidence (examples, themes, credits). Main column follows that order: parameter sections are reordered to follow the stage that takes them (modes, design systems, ambition, quality). This is a reorder within reason, recorded here.
- Typography: Atkinson Hyperlegible Next for text, Atkinson Hyperlegible Mono for commands and section ids. Chosen for character disambiguation (l, 1, I, 0, O), which matters when people copy commands and read ids exactly.
- Color: neutral ink on light paper; one link and wire blue; three status tokens shared by compatibility and the quality results.
- Content: each parameter section header states which stage takes it ("Parameter of stage 1"), with a link back to the stage.
- Behavior: a marker on the rail wire tracks the section in view and slides to the stage that owns it.

## Visual language (Creative freedom)

Palette (light; dark mode redefined on its own terms):
- Paper `#f7f7f4`, surface `#ffffff`, ink `#16191d`, muted ink `#4a525b` (body secondary, 7:1+), rule `#c9ccc6` (decorative dividers), control border `#7a8088` (3:1+).
- Wire / link blue `#1c4fc4`: links, the pipeline wire, the active marker, focus ring. Blue because engineers read it as link without learning; one meaning only.
- Status: verified green `#1e6b3d` with a filled square; experimental amber `#8a5300` with a half-filled square; not tested grey `#5b636b` with an outlined square. Text label always present. Pass, Needs work and Not verified reuse the same three glyphs in the quality section, because they are the same idea (evidence level).
- Dark: paper `#15181c`, surface `#1c2026`, ink `#e8eaed`, link `#8fb0ff`, status tints lightened to keep 4.5:1.

Type: Next 400 body (17 px desktop, 16 px mobile), 600 for labels and h3, 700 for h1 and h2. Mono 400 for code, 600 for the stage numbers. Scale: 13 / 15 / 17 / 21 / 28 / 44. Tabular numerals in the rail. Budget: five woff2 files, about 58 KB, `font-display: swap`, fallback `system-ui` metric-adjusted with `size-adjust`.

Layout, 1280:

```
[skip][Theme: Editorial  Systems*  Studio  Launch  Exhibit]   [Examples][Comparison][Skill repo]
+---------------------+----------------------------------------------------+
| ON THIS PAGE        | Inspired Design                                    |
| Overview            | Grounded in UX. Elevated by design intelligence.   |
|  Introduction       | intro copy                 | Quick install  [Copy] |
|  What it is         |                            | npx skills add ...    |
|  Philosophy         |----------------------------------------------------|
| Process   wire      | What it is / Philosophy                            |
|  o 1 Context        | How it works: 6 stages on a vertical wire,         |
|  |   `- Modes       |   stages 1,2,4,6 show a parameter branch link      |
|  o 2 Authority      | Modes (param of 1) | Design systems (param of 2)   |
|  |   `- Systems     | Ambition (param of 4) | Quality (param of 6)       |
|  o 3 References     | Installation | Compatibility                       |
|  o 4 Plan > Ambition| Examples | About these themes | Credits            |
|  o 5 Build          |                                                    |
|  o 6 Evaluate>Gate  |                                                    |
| Use / Evidence      |                                                    |
+---------------------+----------------------------------------------------+
```

390: top bar wraps the switcher; a sticky strip shows "On this page: <current section>" as a disclosure button revealing the same rail. Main is one column; quick install sits under the intro.

Alignment: two edges (rail left, main left) plus the main column's internal split for the hero and the two manual install blocks.

## Ambition, signature, theme

- Ambition: Balanced (from the brief).
- Signature moment: the pipeline rail. Its marker travels the wire as the reader moves through sections, landing on the stage a parameter section belongs to, so reading the modes table lights stage 1 and its branch. Focusing or hovering a stage's parameter link in how-it-works also lights that branch in the rail. From the subject's mechanism. Reduced motion: marker jumps without sliding; highlight still changes.
- Designed transitions: copy feedback (label swap with a short fade), mobile rail disclosure, cross-document view transition (header stays, main crossfades; reduced motion: no animation).
- Theme: light and dark follow the system preference, no toggle. A second toggle beside a five-theme switcher would confuse the word "theme". Nothing stored.

## Default check

- Blue links: would suit any product. Kept: link affordance for an expert audience, and the wire is literally the navigational path.
- Sticky side nav: common on docs. Kept and changed: it is the process diagram itself, not a plain list.
- Status pills: avoided; status is a glyph plus word in the table cell, no pill.
- Mono: used only for commands and section ids that engineers copy or link, never as decoration.
- Numbered markers: only on the six stages and the three gate groups, which are real sequences.
- No cards grid, no hero stats, no gradient, no fade-up reveals, no arrows on every link.
- Tell scan on plan: no Floor tells planned; Reflex items above justified.
