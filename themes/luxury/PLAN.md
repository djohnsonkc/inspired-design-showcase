# Plan: Luxury theme

Built unattended with the inspired-design skill from `BRIEF.md`. Mode: Create. Policy: Creative freedom for the page; the shared switcher is Strict (included unchanged, tinted only through its three custom properties). No references were studied: the brief names none.

## Hierarchy, flows and states

- First screen: the title, the tagline and the line, with nothing else competing, plus a quiet list of the sections so every word is one step away.
- Then, in manifesto order: this theme, principles, process, evidence, eight designers, composer, install, questions, footer.
- Flows: read; jump to a section from the contents list or a `#id` link; compose and copy a brief; copy the install command; follow links to the skill and the other themes; switch themes.
- Composer states: empty, partly filled, filled, copied (about two seconds, announced), copy failed (message, brief selected, announced), reset ("Start over"). Install copy: copied and failed.
- Other states: first visit, arrival at `#id`, mobile, reduced motion, keyboard focus, 200% text.

## Concept: two edges

The whole page hangs from the same two vertical edges, the left and right of one reading measure, and the title is set so its ink lands exactly on both. Restraint becomes visible as exactness: nothing is added, everything is placed.

- Composition: one measure column; section headings hang in a narrow margin to its left. No boxes, no cards.
- Typography: one serif family. The title is fitted to the measure by its measured ink width, not eyeballed.
- Color: ink on paper, with one red used only for "where you are, what you chose".
- Imagery: none. The hairline under the title is the only drawn element.
- Content: every word of the manifesto, paced by space rather than divided by ornament.
- Behavior: still. One hairline draws once between the two edges on arrival.

## Three directions

1. **Two edges** (chosen). The page is measured from two edges; the title fills the measure exactly and a hairline with a rubric tick at each end marks them. Fits the job: restraint done exactly, with every word easy to reach in one ordinary column.
2. **Rests** (runner-up). Pacing borrowed from musical rests: each statement alone in a full viewport, the page made of measured silences. Strong on stillness, but it stretches the page and makes the evidence, composer and install harder to reach, which the brief's "every word easy to reach" forbids.
3. **One object per room** (discarded). Each section hung like a single object on a white wall with a caption. The first idea a designer reaches for with "luxury, minimal", and close to the gallery or fashion pastiche the brief rules out.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| paper | `#f4f4f2` | Background. A near-neutral off-white: not cream, not cold white. |
| ink | `#1b1b1a` | Text, title, hairline, primary button. |
| muted | `#595954` | Labels and secondary text (about 6.6:1 on paper). |
| rule | `#cfcec8` | Decorative hairlines between rows only. |
| edge | `#84837c` | Control boundaries (above 3:1). |
| rubric | `#9e1f24` | One meaning: focus, selection, current theme, the edge ticks. |

Why: the concept is ink placed exactly on a page, so the palette is ink and paper. The single red is the old rubricator's mark: used sparingly, it shows where attention is. Switcher tint: bg `#1b1b1a`, text `#f4f4f2`, accent `#f0a3a0`.

## Type

- Source Serif 4, variable (weight and optical size axes), bundled, latin subset, roman and italic (about 250 KB).
- Title: weight 300, optical size 60, tracking -0.012em, sized by container units so ink width equals the measure (ratio 6.107 and left side bearing 0.04em measured in Chromium).
- Principles' claims: 24 to 32px, weight 400. Body: 17 to 18px, line height 1.6. Section headings: small caps, 16px, 600, hung in the margin.
- Commands and the composed brief: platform monospace stack (functional only).
- Why: a reading serif with true optical sizes keeps the thin display cut and the sturdy text cut in one voice, which is the "exact detail" the brief asks for. A high-contrast Didone was rejected as the luxury default and a fashion signal.

## Layout

One sentence: a single measure, with headings hung in the margin, set slightly right of center so the composition leans toward the text.

Why not the obvious: a centered single column with big centered headings would be the generic minimal page; hanging the headings keeps the column pure text and gives the eye one edge to return to.

```
wide (>= 64rem)
|        margin 11rem   gap   measure 36rem          |
|                            ' Inspired Design '      |
|  This theme               |-------------------|    |  <- hairline, rubric ticks at both edges
|  What the skill ...        Grounded in UX. ...      |
|  ...                       Same words. ...          |
|                                                     |
|          THIS THEME (sticky)   Theme / Luxury ...   |
|      WHAT THE SKILL BELIEVES   Claim                |
|                                paragraph            |

narrow
| Inspired Design      |
|----------------------|
| tagline, line        |
| contents             |
| HEADING              |
| content              |
```

Alignment: two vertical edges for all content; the margin column's right edge is the only other line.

## Dimensions

- Visual richness: low, ink, paper and space (from the brief).
- Motion: still, one hairline drawn once (brief: still or very subtle).
- Dimensionality: flat (brief: flat to subtle; flat chosen because depth would be decoration).
- Expression: high, through exact proportion.
- Density: very low.
- Personality: poised.
- Interaction: minimal and exact: native radios with a red accent, plain buttons.
- Habit check: a serif on off-white with a red accent sits near the "cream, serif, terracotta" tell. Changed: paper is neutral, not cream; the red is a deep rubric used only as a state color, not a brand accent; the serif is a text face with optical sizes, chosen for the exact-fit title.

## Ambition

Showpiece (stated in the brief). Avenue: composition and expressive typography, not motion.

## Signature moment

The opening: "Inspired Design" set so its ink spans exactly the reading measure, with a hairline beneath that draws once from the left edge to the right, a small red tick standing at each end. Every later line of the page starts and stops on those same two edges. Source: the manifesto's claim that restraint can be the centerpiece; the page proves it by exactness. Response to use: at any width the title refits so it still lands on both edges. Reduced motion: the hairline and ticks are simply there; the composition is the moment, so nothing is lost.

## Theme

Light only. The concept is ink on paper and the brief asks for no dark mode; the switcher handles moving between designs. System preference is not overridden, and forced colors keep the hairline visible.

## Tell scan (plan)

- Cream, serif, terracotta: near it; changed as described under Dimensions.
- Flat by default: no. The stillness is the decision, and the signature is noticeable at Showpiece through the exact title fit.
- Tracked all-caps eyebrow above every heading: avoided. Headings are the section headings themselves, in small caps, hung in the margin, with no separate eyebrow.
- Everything centered: avoided; one left-aligned measure set right of center.
- Numbered markers on non-sequences: principles carry no visible numbers; the six process steps, a real sequence, do.
- Cards: none. Hairline row rules only where rows align (dimensions, designers, options).
- Fade-up on scroll, parallax, hover lift: none.
