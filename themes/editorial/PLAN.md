# Plan: Editorial theme (site root)

Unattended build. Decisions that would normally be confirmed with the person are made here and recorded.

## Context and authority

- Mode: Create. Policy: Creative freedom (from the brief). No existing design system; the switcher contract and the content file are the fixed constraints.
- Audience: design leads and managers, expert, reading unhurried on a laptop, sometimes on a phone. They scan for the philosophy and how quality is judged, then the process.
- Job of the one surface: let a design lead read the philosophy and process and decide to look at the examples.
- References: none supplied. Borrowing note: not applicable. No outside direction imported.

## Hierarchy, flows and states

- First screen (1280 x 800): skip link, theme switcher, site links (Examples, Comparison, Skill repository), then the title, the tagline and the introduction. Nothing unrelated before the philosophy: introduction, what it is, philosophy, in that order.
- Reading order of sections, reordered within reason: introduction, what-it-is, philosophy, how-it-works, ambition, modes, design-systems, quality, examples, about-these-themes, installation, compatibility, credits. Reason: the argument ends at the evidence (examples) at the point a reader has finished judging the method; installation and compatibility are reference for someone who has already decided.
- Flows: read; jump via contents; go to examples, comparison or repository (one step from the header, and again in context); copy a command; switch theme.
- States:
  - Arrival with a fragment: every section is always visible, so the browser scrolls to it; `scroll-margin-top` keeps headings clear of the edge.
  - JavaScript off: switcher and all links are plain anchors; copy buttons are not rendered (they are `hidden` until script enables them), the commands stay selectable text.
  - Storage unavailable: every `localStorage` read and write is in `try`/`catch`; navigation never waits on it.
  - Copy: success shows "Copied" on the button and announces it politely; failure (no clipboard API or denied) says "Copy failed. Select the text and copy it." and selects the command text for the reader. Button resets after a few seconds.
  - 390 px: hanging heads move above their text; tables stay tables (the widest has three short-label columns and wraps); code blocks scroll inside themselves, not the page.
  - Reduced motion: the only motion is the view transition crossfade and the copy feedback; under reduced motion the transition animation is removed.
  - Return visit: no redirect (contract). Arrival stores `editorial`.

## Concept

Three directions, each from a different source:

1. **The essay with a margin** (subject's object: the long-form critique). The page reads as one considered essay. Section headings hang in a left margin like a book's running heads, so scanning down the margin is the table of contents and the right column is an uninterrupted reading measure. The thesis line is the only text allowed to leave the measure.
2. **The editor's proof** (people and rituals: the design review). The page as a marked-up proof: blue-pencil annotations in the margin flagging defaults and judgment calls. Runner-up.
3. **The brief to hand-off ledger** (process over time). The page laid out as the six steps, with every other section filed under the step it belongs to. Not the obvious metaphor, but it would bend philosophy and installation into a process frame that does not fit them.

Chosen: 1, the essay with a margin. It fits the job (sustained reading by experts, scanning for philosophy and quality) and lets typography and rhythm carry identity, which the brief asks for. Runner-up: 2; it is more striking but annotations would add copy that is not in the content file, and invented marks would be decoration without meaning. One idea from 2 survives as the accent color: an editor's blue pencil, the tool of judgment rather than taste, used only for links, focus and the current-theme mark.

How it shows:
- Composition: two columns at wide widths, a margin (about 14rem) holding hanging heads, and a reading column of about 36rem. Generous vertical space between sections, tighter within. The thesis breaks across both columns.
- Typography: one serif family carrying everything from caption to display through optical sizes; mono only for commands.
- Color: neutral paper and ink, one blue-pencil accent.
- Imagery: none. No illustration would carry information here.
- Motion: none on the page beyond feedback; a crossfade view transition between themes.

## Palette (Creative freedom)

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--paper` | #f6f6f3 | #16181c | Page. A neutral off-white, deliberately not cream. |
| `--ink` | #1a1c20 | #e8e8e3 | Body and headings. |
| `--ink-2` | #4b505a | #b3b6bd | Secondary text: captions, table heads, notes. At least 7:1 on paper. |
| `--rule` | #8e939c | #6a6f78 | Table and section rules where they group rows; 3:1 against paper. |
| `--pencil` | #1f3f9f | #9fb4ff | Links, focus ring, current theme mark. Blue pencil: an editor's tool. |
| `--well` | #ebebe6 | #20232a | Command blocks: a surface, because each is one object people act on (copy). |

Dark appearance follows `prefers-color-scheme`; there is no separate toggle, because the switcher is already the page's only chrome and the brief does not ask for one. Checked on its own terms, not inverted.

## Type

- **Literata** (variable, wght and opsz, OFL): designed for long-form screen reading, which is the brief's first accessibility need. Body 1.1875rem (19px) at weight 400, line height 1.6, measure about 66 characters. Hanging heads 1.375rem weight 600. Title 3.5 to 5rem weight 500 with tight leading. The thesis at clamp(2.25rem, 5vw, 4.25rem), weight 400, optical size at maximum, so its fine detail shows at the size it is read. Italic used for the tagline and the thesis attribution context only.
- **IBM Plex Mono** 400 (OFL): commands only. Its slab terminals sit with Literata's sturdy serifs.
- Tabular figures in the step list. Balanced wrapping on headings.
- Fallbacks: Literata falls back to Georgia / "Times New Roman" / serif with a metric-adjusted fallback face (size-adjust) to limit shift; Plex Mono to Consolas / Menlo / monospace.
- Budget: three files, about 240 KB total (Literata roman and italic variable, Latin subset; Plex Mono 400 Latin). Roman preloaded. `font-display: swap`, so text shows at once in the fallback.

## Layout

One sentence: a quiet essay whose headings hang in the margin, so the margin is the contents and the column is the reading.

```
1280                                         390
[skip] Theme: Editorial Systems ...  Ex Cmp Repo  [skip]
                                                  Theme: Editorial Systems
 CONTENTS      | Inspired Design                  Studio Launch Exhibit
 list of       | Grounded in UX. Elevated ...     Examples Comparison Repo
 sections      | intro paragraphs                 Inspired Design
---------------+------------------------------    tagline / intro
 What it is    | paragraphs (36rem measure)       Contents (list)
---------------+------------------------------    What it is
 "Teach design judgment, not design taste."       paragraphs
 (full width, display size)                       "Teach design judgment,
 Design        | paragraphs, three disciplines     not design taste."
 philosophy    |                                  ...
 How it works  | 1..6 steps
 ...
```

Alignment: two vertical edges (margin and column) shared by every section; the thesis aligns to the margin's left edge and is the one deliberate break.

## Ambition and signature

- Ambition: Quiet (stated in the brief).
- Signature moment: the thesis, "Teach design judgment, not design taste.", set as the page's only display line outside the title, breaking out of the reading measure across margin and column, with space above and below that nothing else on the page gets. It comes from the content itself; the brief names it as the one thing that should make the page unmistakable. It is still, so it has no reduced-motion variant to design; it reads the same everywhere. At 390 px it remains the largest text after the title.
- Theme: light and dark, following the system preference; light is the initial appearance when no preference is expressed.

## Switcher

Shown open (not a disclosure): five short names fit one line at 1280 and two at 390, and an open list needs no extra step. `nav aria-label="Theme"`, a visible label "Theme", list of five links in contract order. Editorial carries `aria-current="page"`, bold ink with a blue-pencil bar above it, no link underline, so it does not read as an action. Script: store `editorial` on load; on choosing another theme, store its id, find the last section whose top is at or above 30 percent of the viewport height and append `#id`; choosing Editorial does nothing.

## Default check

- Serif on a light page: would I choose it for any product? No; it is chosen for long reading by design leads, and the paper is neutral, not cream, with a blue accent, not terracotta. Changed from a first instinct of a warm paper.
- Hanging heads: justified by the scan behavior named in the brief.
- Section numbers: not used on sections (they are not a sequence); used only for the six process steps and the three quality groups, which are ordered.
- No eyebrows, no cards, no feature grid, no arrows on links, no icons.
- Tables keep horizontal rules only where rows need separating; no newspaper pastiche (no column rules, no dense columns).

## Changes made during the build

Recorded here so the plan matches what was built.

- The thesis breaks out of the measure to the right (reading column plus the space beyond it), not across the margin, so the section heading can stay first in both reading order and visual order. At narrow widths it follows the heading.
- The top bar became sticky. Rendering showed that a switcher reachable only at the top of the page sends the reader back to the introduction before they can use it, which defeats the contract's "keep the reader's section". At wide widths the one-line bar stays visible with a hairline once scrolled. At narrow widths it tucks away while reading down and returns on any scroll up or focus; with script off it is not sticky, so it never covers fragment targets.
- The header link to the comparison reads "Comparison" so the bar fits two short rows at 390 px; the content flow keeps the full name, "With and without the skill".
- The visible "Theme" label is hidden visually at 390 px to keep the five names on one line; the landmark keeps its accessible name.

## Tells scan of the plan

Floor: none planned. Reflex: serif on light (justified above); thesis set large (brief asks for it). Finish: curly quotes, balanced headings, non-breaking where needed.
