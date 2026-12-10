# Plan: Launch theme

Unattended build. Decisions that would normally be confirmed with the person are made here and recorded.

## Context, mode and authority

- Mode: Create. Policy: Creative freedom (stated in the brief). Ambition: Showpiece (stated in the brief).
- Audience: first-time visitors, often on a phone from a shared link, short attention, may expect "AI design" to mean templates.
- One job: a memorable understanding of what the skill is, then lead to the examples.
- References: none supplied, so there is no Borrowing note. No outside design direction used.
- Content: every word of `content/site-content.md`. Headings kept or lightly paraphrased; no claims added.

## How it works (before how it looks)

- First screen: the name, the one-line description, the tagline as the signature moment, and two actions: "See the examples" (examples index, primary) and "Install the skill" (jump to installation, secondary).
- Sequence: story first, low density (introduction, what it is, philosophy, how it works, ambition), then the method in denser form (modes, design systems, quality), then the destination (examples and the comparison), then complete reference (installation, compatibility, about these themes, credits). Examples move ahead of installation; that is the brief's main job.
- Header (sticky, slim): wordmark text (not a control), then the theme switcher (first control after the skip link), then an "Examples" link, so the examples index is one step away from anywhere on the page.
- Switcher: disclosure button "Theme: Launch" with `aria-expanded`, list of five links in a `nav` named "Theme"; current marked with `aria-current="page"` and a visible "current" mark. Escape closes and returns focus; outside click closes. Links work with JS off. JS stores the id, keeps the section in view (30 percent rule), ignores the current theme.
- States: first load (entrance plays once per session); arrival with a fragment (no entrance, section in place under the sticky header via `scroll-margin-top`); reduced motion (no movement, everything drawn); JS off (all content and lines drawn; the disclosure button stays hidden and the five theme links show inline, so switching still works); storage unavailable (every read and write in try/catch, nothing depends on it); copy command (copied, and failed with a "select and copy" instruction, announced politely); 390 px (recomposed, not shrunk).

## Concept

Three directions, from different sources:

1. **The step** (mechanism, from the tagline itself). An architectural section drawing. The page stands on a ground line; "Grounded in UX." sits on the ground, a riser climbs exactly one storey, and "Elevated by design intelligence." stands on the level above. Elevation is built on the foundation, not floating. The ground line recurs as the structure of every section.
2. **The brief becomes the page** (process over time). A design brief annotated live, each of the six steps layering onto a canvas until the page is built.
3. **Default versus decision** (the people and their wrong expectation). Opens on a generic template and dismantles it, line by line, into a reasoned design.

Choice: **The step.** It makes the tagline felt in the composition itself (the brief's "unmistakable" requirement), it reads in one glance on a phone, and it holds content rather than hiding it. Runner-up: direction 2; it explains the process well but delays the "what is this" answer past ten seconds. Direction 3 was rejected because it would put a generic template on the first screen, and the brief warns against spectacle and against looking like one.

How the concept shows:
- Composition: everything stands on a ground line. Headings sit on rules with a small datum mark. Story sections are on "air" (light); the destination (examples) and the end (credits) are on "ground" (dark earth), so the page starts in the air and lands on the ground.
- Typography: one variable family, Archivo (wght and wdth axes). Grounded text is set heavy and wide, a low, planted stance; elevated text is set light and condensed, tall and lifted. The axes carry the idea.
- Color: mineral air, moss-earth ground, one survey-orange datum mark for elevation and progress.
- Imagery: none photographic. Section-drawing conventions (ground line, earth hatching, datum triangle, risers and treads) drawn in CSS.
- Motion: the hero entrance draws the ground line, climbs the riser, draws the upper level and lifts the elevated line out of it (about 1.1 s, once per session). In "How it works" the treads of a six-step stair take the datum color as the reader climbs through them (native scroll-driven animation, static where unsupported). Nothing else moves.

## Visual language (Creative freedom)

Palette (all text pairs checked):
| Token | Value | Role |
| --- | --- | --- |
| air | #F0F2EE | page background, the open space above ground |
| air-2 | #E2E7E0 | code blocks, table heads |
| ink | #15211E | text and the ground line (14.7:1 on air) |
| ink-soft | #4A5753 | secondary text (6.7:1) |
| ground | #22302B | earth band for examples and credits |
| on-ground | #E8EEE9 / #AEBBB4 | text on ground (11.7:1 / 6.9:1) |
| datum | #FF7A3D on ground, #B23C0C on air | elevation marks, focus accent, links on hover (5.3:1 both) |
| hatch | #8C9A93 | earth hatching, decorative only |

Why: earth and air are the subject's own two words. Not cream and terracotta, not near-black with one acid accent: the base is light and cool, and the dark is a considered earth used only where the page lands.

Type: Archivo variable, one file (90 KB, latin, wght 100 to 900, wdth 62 to 125), `font-display: swap`, preloaded, fallback "Archivo fallback" from Arial/Helvetica with size-adjust 102 percent and matched ascent and descent. Code in the platform monospace stack (code only).
Scale: display clamp(2.6rem, 9vw, 7.5rem); statement clamp(1.6rem, 3.6vw, 2.75rem); h2 clamp(1.9rem, 4.5vw, 3.25rem); body 1.0625rem with 1.6 line height; small 0.875rem.

Layout: hero wireframe (desktop; at 390 px the same step with narrower columns):

```
Inspired Design            [Theme: Launch v] [Examples]
---------------------------------------------------------
Inspired Design (h1)
An AI design skill that combines ...   (lead, max 34ch)

                         ELEVATED BY
                         design intelligence.
                      ___________________________ +1
GROUNDED              |
IN UX.                |
______________________|______________________________ 0
/////// earth: Built to help AI ...  It should be remarkable.
        [See the examples]  [Install the skill]
```

Alignment: one content column (max 76rem) with a left edge shared by every section; reading text held to about 65 characters.

Sections:
- What it is: a large statement paragraph, then the rest in a narrower column; status as a marked note.
- Philosophy: the quote at display size; three equal piers on one shared ground line for the three disciplines (three columns justified: the content says three disciplines, all equal, none excusing another; no icons, no cards).
- How it works: a six-step rising stair on wide screens (each tread higher than the last); a vertical stair at narrow widths. The numbers are a real sequence.
- Ambition: the table, with a decorative height bar per level (hidden from assistive tech).
- Modes and design systems: side by side on wide screens, denser tables.
- Quality: the ordered three groups as courses, foundation first and heaviest.
- Examples: on ground. Six large linked rows, then the comparison as its own feature, then the examples index as the primary action.
- Installation, compatibility, about these themes, credits: reference layout, complete, copy buttons on every command.

## Ambition, signature moment, theme

- Ambition: Showpiece (from the brief). The centerpiece is the step: the composed headline plus its entrance.
- Signature moment: the tagline as a section drawing. Source: the tagline's own words. Response to use: it plays once per session, is skipped on fragment arrival, and in "How it works" the stair responds to the reader's scroll. Reduced motion: the step is drawn complete at once; the stair treads show their final state; nothing lost.
- Theme: one light appearance with a fixed dark earth band. Reason: the ground and air are material colors of the concept; a dark mode would invert the metaphor. `color-scheme: light` is declared so form controls match.
- View transitions: `@view-transition { navigation: auto; }`; under reduced motion, animation removed.

## Default check

- Headline type: Archivo because its width axis can express planted against lifted; a single default sans would carry nothing. Kept.
- Three-column piers: justified by the content (three equal disciplines). Kept, no icons.
- Fade-up reveals on every section: rejected. Only the hero and the stair move.
- Tracked caps eyebrows: not used. Section labels are headings standing on ground lines.
- Arrows on every link: no. Only the primary action and the examples rows, where direction means "leave this page".
- Middle-dot meta: not used.
- Changed after the check: I first planned the "Elevated" line to rise out of a full-width ground, which put it above "Grounded" and reversed the reading order. Changed to a stepped composition that reads left to right in tagline order.

## Tell scan of the plan

Floor: none planned. Reflex: three-column piers (reason above); numbered markers (the six steps are a sequence); single orange accent on dark ground (the base is light; the dark ground is used twice, for meaning). Finish: curly quotes, balanced heading wrap, tabular figures in tables.
