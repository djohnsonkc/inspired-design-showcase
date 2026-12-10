# Plan: Studio theme

Mode: Create. Policy: Creative freedom (stated in the brief). Ambition: Balanced (stated in the brief). Unattended build: no questions asked; decisions are recorded here.

## Context
- Audience: founders and product teams (PMs, designers, engineers), on a phone or laptop between meetings. They scan for what would change about their work, then for how to start.
- One surface, one job: persuade a product team to try the skill on their next brief.
- Wrong expectation to overturn: "AI-built interfaces all look alike." Do not claim the skill replaces a designer.
- Content: all of `content/site-content.md`, nothing added. No references were supplied, so there is no Borrowing note; the direction comes only from the brief.

## Hierarchy and flows
- First screen: what it is (name, tagline, one-paragraph description), why it matters (the "more than functional" line), and three next steps: install (primary), see the examples, see the with and without comparison. Skill repository link sits in the top bar. (Changed during build: the bar became sticky so the switcher can keep the reader's section from anywhere; to keep it one row on phones, the repository link moved into the hero actions.)
- Flows: understand the value; see the examples; learn how to write a brief and install; switch theme.
- Order, reordered within reason: introduction, what-it-is, **examples** (moved up: this audience needs to feel the difference early, and opening examples is a named outcome), philosophy, how-it-works, ambition, modes, design-systems, quality, installation, compatibility, about-these-themes, credits.
- States: fragment arrival (all sections are always visible; `scroll-margin-top` keeps headings clear of the top bar); JavaScript off (everything readable, switcher works as links, copy buttons stay hidden, thread drawn static); storage unavailable (try/catch, navigation never blocked); 390 px (recomposed single column, tables kept as two or three narrow columns that wrap); reduced motion (no drawing, thread shown complete); copy success ("Copied") and failure ("Could not copy. Select the command and copy it.") announced in a polite live region.

## Divergence
1. **The crit wall** (people and rituals): sections pinned as sheets on a studio wall; quality verdicts as stamps. Risks cute pastiche, which the brief rules out.
2. **The promise, carried through** (process over time, and the page's own job): the closing line of the introduction, "It should be remarkable.", is underlined by hand, and that line becomes a thread that runs down the page's margin and ties off at every section as the reader reaches it. The page keeps its promise section by section. Not the obvious metaphor for "AI design".
3. **Material samples** (objects and materials): the three disciplines as paper and ink swatches, sections as a sample book. Pretty, but says little about tracing decisions to a brief.

Chosen: 2. It makes the brief's "one thing" (the promise feels earned by the page itself) literal, and the thread stands for the skill's idea that every decision traces back to the brief. Runner-up: 1, rejected because it leans cute.

## Concept in each avenue
- Composition: a left "thread gutter" holds the line and a knot per section; content sits in one reading column with deliberate wide breaks (examples, philosophy disciplines, how-it-works) for pacing.
- Typography: one characterful grotesk, used large and confident in display, quiet in text.
- Color: a saffron field for the opening and the "using it" prompt (the two places where someone is asked to act), spruce for the thread and every link and action, warm white ground.
- Imagery: none beyond the drawn line. Type, color and the thread carry the idea.
- Motion: the underline draws once on arrival; the thread fills as the reader scrolls; knots tie off when their section is reached. Nothing else moves except state feedback.

## Palette
| Token | Value | Role | Why |
| --- | --- | --- | --- |
| paper | #FBF9F5 | page ground | warm white, not cream; keeps saffron fields vivid |
| ink | #221E1A | text, primary button | warm near-black, softer than pure black |
| ink-soft | #5B544C | secondary text | stays above 4.5:1 on paper and tint |
| saffron | #F2B53A | hero and prompt fields | warmth and energy without the clay or terracotta default |
| saffron-tint | #FCEBC4 | highlighted rows and code panels | quiet echo of the field |
| spruce | #1D5A50 | thread, links, focus partner | one meaning: what connects and what you can follow |
| rule | #D9D1C4 | hairlines between rows | grouping in tables only |
| stitch | #A89C8A | undrawn thread | decorative |

## Type
- Bricolage Grotesque (variable: weight 200 to 800, width 75 to 100, optical size 12 to 96; SIL OFL), self-hosted as one Latin-subset woff2, about 150 KB. Its ink-trap, slightly hand-cut shapes give a human voice; it stays a confident grotesk, not cute. Optical size lets one family carry display and text.
- Roles: display 800 weight, condensed width 88, sizes clamp(2.6rem to 5.6rem); section headings 700, about 2.2rem; body 400 at 1.0625rem, line height 1.6; labels 600.
- Code: platform monospace stack (no identity depends on it).
- Fallback: Arial with metric overrides (size-adjust, ascent and descent), then system sans. `font-display: swap`, preloaded.

## Layout
One sentence: a single reading column hung from a margin thread, with wide breaks where the content is a set (examples, disciplines, steps).

```
[skip] Theme: Editorial Systems [Studio] Launch Exhibit   (sticky)
+--------------------------- saffron ----------------------------+
|  Inspired Design                                               |
|  Grounded in UX.                                               |
|  Elevated by design intelligence.                              |
|  description / built to help...                                |
|  [Install the skill] [See the examples]  With and without      |
|  Because good design should be more than functional.           |
|  It should be remarkable.                                      |
|  ~~~~~~~~~~~~~~~~~~~~~~~~~~~ underline curls down into margin  |
+--|-------------------------------------------------------------+
   o  What it is
   o  Examples          [name / desc] [name / desc]  (2 cols)
   o  Philosophy        big quote; three disciplines (3 cols)
   o  How it works      six numbered steps (2 cols)
   o  Ambition / Modes / Design systems (tables; modes and systems side by side)
   o  Quality
   o  Installation      code blocks with copy; saffron "using it" prompt
   o  Compatibility / About these themes / Credits
```
Alignment: thread gutter at left; all content shares one left edge.

## Ambition, signature, theme
- Ambition: Balanced, from the brief.
- Signature moment: the hand-drawn underline under "It should be remarkable." that becomes the thread. Source: the page's own promise and the skill's tracing of decisions to the brief. Response: fills to the reader's position as they scroll; each section's knot ties off (fills spruce) as it is reached. Reduced motion and no-JS: the line is shown complete and still, every knot tied. It never delays content.
- Designed transitions: theme switch via cross-document View Transitions (crossfade; shortened under reduced motion); copy feedback.
- Theme: light only, `color-scheme: light`. The five site themes are the variety; a dark variant was not asked for and would dilute the saffron field. No saved preference to respect other than the site theme id.

## Default check
- Saffron and spruce on warm white: would I use it elsewhere? Only because of this brief: warm, not cute, and not the cream, serif and terracotta default. Kept.
- Grotesk with character rather than a serif headline: chosen to avoid the editorial look another theme owns and to sound like a studio talking. Kept.
- Three-column disciplines: the content says the three are equal peers; equal columns state parity. No icons. Kept with that reason.
- Numbers: only on the six steps and the three quality groups, which are real sequences.
- No eyebrow labels, no arrows on every link, no fade-up reveals, no hover lifts, no cards inside cards.
- Changed: dropped an early idea of a scroll-progress bar at the top; the thread replaces it and carries meaning.
