# Plan: Retro theme

Skill step 4, written before the build. Mode: Create. Policy: Creative freedom for the page; Strict for the shared switcher (used as its contract says, tinted only through its three properties). References: none; the brief asks for none, so there is no Borrowing note.

## How it works first

- Surface: one marketing page. Single most important job: let a reader follow the skill like a manual: understand the procedure, check the specifications and run the install.
- First screen: the title block (title, tagline, line) beside a numbered contents list, so the reader sees the whole manual and can jump to Install in one click. On wide screens a thumb index on the right edge gives the same jump from anywhere on the page.
- Flows and states: read top to bottom; jump by contents list or thumb index; arrive at `#<id>` (headings get scroll margin, nothing sticky covers them); compose a brief (empty, partly filled, filled, copied, copy failed, reset, exactly the manifesto's wording); copy the install command (copied, copy failed with the command selected); follow links to the skill and the other themes; switch themes with the shared switcher.

## Concept

**Thumb-indexed operating manual.** The manifesto is treated as the manual for a piece of equipment: ten numbered sections, principles as numbered clauses (3.1 to 3.7), the six steps as a numbered procedure, the dimensions and benchmark rounds as specification tables, and the install as a command reference. Composition: a ruled single text column with a narrow margin column for numbers, like a manual page. Typography: a condensed grotesque for section numbers and headings, a book serif for reading, a monospace only where text is typed into a machine. Color: one spot ink on paper, as manuals were printed in black plus one color. Imagery: none beyond print devices (rules, a halftone screen tint). Behavior: the thumb index tracks the section you are reading, the one active element.

## Divergence

1. **Thumb-indexed operating manual** (chosen). Chapters, clauses, procedures, spec tables, and a printed thumb index on the page edge as navigation. Fits the job best: high density for scanners, linear reading order for the procedure, and the thumb index makes "move between sections" and "find the install" physical and fast.
2. **Fold-out quick reference card** (runner-up). The whole manifesto as one laminated reference card: a dense grid of panels to scan side by side. Strong on density and the install command, but the seven principles and five answers are paragraphs that read poorly in small panels, and the procedure loses its order in a grid.
3. **Schematic or block diagram.** The process drawn as a wiring diagram with labeled components, sections hung off it as callouts. Discarded: it turns prose into labels, hurts reading order for screen readers, and is the obvious "technical" costume rather than how manuals actually taught.

## Palette

| Token | Value | Role | Why |
| --- | --- | --- | --- |
| `--paper` | `#f4f3ee` | Page | A neutral, slightly grey paper, not cream (avoids the cream-and-clay tell) |
| `--ink` | `#16181d` | Text, rules | Black printing ink |
| `--ink-2` | `#4a4f57` | Secondary text, labels | Still above 7:1 on paper |
| `--spot` | `#1d4ea8` | Section numbers, links, current tab, focus | The single spot color a manual would print with; blue, because it reads as technical documentation rather than warning |
| `--screen` | `#dfe6f3` | Table header fills, tab rest fill | A screen tint of the spot ink, the cheap second color of print |
| `--caution` | `#f0b429` | The experimental note | Manuals reserve one warning color for cautions; ink text on it |

Theme switcher tint: background `#16181d`, text `#f4f3ee`, accent `#8fb0ec`.

## Type

- **Archivo** (variable, width axis), condensed at about 75% width and weights 600 to 800: section numbers, headings, table headers, thumb tabs. Technical print relied on grotesques at narrow widths to fit labels into tables; the width axis lets one file do display and labels.
- **Source Serif 4** (variable weight): body at 17 to 18px, line height 1.55, measure about 68 characters. Long principle and answer paragraphs need book reading type, which is what makes the manual "followable" and not a spec dump.
- **Source Code Pro**: commands, commit hashes and the composed brief only, because those are text a machine reads. Not used for labels.
- Scale: 13 / 15 / 17 / 22 / 30 / clamp(44 to 88). Tabular numerals in tables and section numbers.
- Budget: three woff2 files, about 163 KB, `font-display: swap`, latin subset only. Fallbacks: Arial Narrow then system sans for Archivo (keeps narrowness), Georgia for the serif, Consolas or Menlo for code.

## Layout

One sentence: a manual page with a margin column of section numbers, a single reading column, and a thumb index on the right edge.

Why not the obvious: the obvious landing page is a centered hero and card grids; a manual's discipline is a fixed margin and a single column, which is what lets a reader scan numbers down the left.

```
+--------------------------------------------------------------+--+
| [halftone band]                                               |1 |
|  INSPIRED DESIGN (huge, condensed)   | CONTENTS               |2 |
|  Grounded in UX...                   | 1 Inspired Design      |3 |
|  Same words. Different designer.     | 2 This theme ... 10    |4 |
+------+-------------------------------------------------------+5 |
| 2    | This theme: spec plate (table of fields)              |6 |
| 3    | What the skill believes: clauses 3.1 to 3.7           |7 |
| 4    | From brief to hand-off: procedure 1-6 + levels table  |8 |
| 5    | How it was tested: rounds table, CAUTION box          |9 |
| 6    | Same words, eight designers: parts list, Retro=current|10|
| 7    | Write a brief: three fieldsets | output + buttons     |  |
| 8    | Install: command + copy, prompt, condensed route      |  |
| 9    | Questions 9.1-9.5                                     |  |
| [switcher]  footer: credits, license, about, links        |  |
+--------------------------------------------------------------+--+
```

Alignment: two edges, the margin column (section numbers) and the text column. At 1024px and up the thumb index sits fixed on the right; below that it is hidden and the contents list in the opening carries navigation. Under 720px the margin column folds above each heading, tables become stacked records, and the composer stacks.

## Dimensions

- Visual richness: medium, print texture of rules, screen tints and one spot ink. From the brief.
- Motion: low, one tab slide. Only the thumb index moves.
- Dimensionality: flat, printed paper. No shadows.
- Expression: medium, manual conventions carry the voice.
- Density: high, tables and numbered steps.
- Personality: earnest, procedural.
- Interaction: standard, plus the thumb index.
- Habit check: the serif plus grotesque plus mono trio is a common habit of this kind of work; kept because each role maps to a real manual convention (body text, labels and tables, typed commands). Light only is a decision, not an omission (see Theme).

## Ambition

Balanced, stated in the brief.

## Signature moment

**The thumb index.** Printed manuals cut tabs into the page edge so a reader could open straight to a chapter. Here ten tabs on the right edge show the section numbers; the tab for the section you are reading slides out and fills with spot ink as you scroll, and each tab is a real link that jumps to its section. It responds to reading, not to time. Reduced motion: the current tab changes color and fill instantly with no slide. Below 1024px it is hidden, because the edge is too narrow; the contents list does the job.

Designed transitions for main state changes: the copy buttons swap label with no motion; the composer output swaps text instantly (it is read, not watched).

## Theme

Light only. The concept is ink on paper, and a dark version would be a different object (a terminal), not the same manual. `color-scheme: light` is declared so form controls match. System dark preference is not followed; recorded as a deliberate decision.

## Tell scan (plan)

- Numbered markers: used, and justified: every number marks a real sequence or a real section number (sections 1 to 10, principles as numbered in the source, six ordered steps, numbered questions).
- Monospace: only for commands, hashes and the brief text that will be pasted into a tool. Not for labels.
- Hairline rules and zero radius: close to the newspaper pastiche tell; the reason is a technical manual, and rules here separate table rows and sections, carrying information.
- Tracked all-caps label: used only in table headers and the thumb index, not above every heading.
- Colored left strip: not used; the caution note is a full filled box with its own label.
- No cards, no gradients, no shadows, no fade-up reveals, no arrows on links.
