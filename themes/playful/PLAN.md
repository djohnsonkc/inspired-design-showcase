# Plan: Playful theme

Built unattended with the inspired-design skill. Mode: Create. Policy: Creative freedom for the page; the shared switcher is Strict (included unchanged, tinted only through its three properties). Inspiration: none, by the brief.

## Job and hierarchy

- Single most important job: get a visitor to try the brief composer.
- First screen: the title, tagline and line, a hero illustration of a brief slip being stamped, and one dominant link, "Write a brief", into the composer. The composer sits directly after the opening (reordered from the manifesto's order, which the brief allows), so on a laptop its top edge shows on the first screen.
- Then the reading path: this theme card, the seven principles, the six steps and ambition table, the evidence table, the eight designers, install, questions, footer.
- Flows and states: composer empty, partly filled, filled, copied, copy failed, reset, exactly as the manifesto defines them; install command copy (copied and failed); arrival at `#<id>`; mobile; reduced motion; keyboard focus.

## Concept

**The rubber stamp desk.** A brief is a slip of paper, and the skill's choices are things you press onto it. Every composer option is a rubber stamp; choosing one presses its ink onto the slip, and the brief fills in. The same ink and paper language carries the rest: section headings are stamped labels, the principles are index cards, the ambition levels are three stamps of rising size, the dimensions in the this-theme card are dials inked to their positions.

- Composition: a desk of paper objects with light overlap and slight rotations, held on one content column so it stays orderly.
- Type: a rounded, heavy system face for stamped words; a readable system sans for body; monospace only for the brief and the install command, which are text to paste.
- Color: blotting paper green as the desk, three ink colors with fixed meanings.
- Imagery: inline SVG drawn for this page: stamps, the slip, dials. No illustration unrelated to content.
- Behavior: choosing presses. Motion is short, answers the visitor and never plays on its own.

## Three directions

1. **The rubber stamp desk** (chosen). Choices as stamps pressed onto a brief slip. It turns the most important job into the most tactile thing on the page and draws its imagery straight from the word "brief". Playful without toys: stamps are office tools.
2. **The mixing desk** (runner-up). Every dimension is a fader on a sound desk; the visitor slides them and the page restyles itself. Strongest on "the ideas are things you can touch", but it invents an interaction the content does not define, would need new copy to explain itself, and pulls attention from the composer, which is the job.
3. **The construction kit.** The page as a flat-pack kit with numbered parts and an assembly sheet for the six steps. Reasonable, but it is the first idea for "process" and its numbered-parts language would put sequence markers on content that is not a sequence (the principles).

Choice: the stamp desk, on fit to the job: it makes the composer the signature, not a side show.

## Palette (light depth, warm but not cute)

| Token | Value | Role |
| --- | --- | --- |
| `--desk` | `#dfece3` | Page background, blotting paper green |
| `--paper` | `#fffdf7` | Cards and slips |
| `--ink` | `#1c2452` | Text, deep ink blue |
| `--ink-soft` | `#3f4775` | Secondary text |
| `--blue` | `#2348b8` | Audience ink; links and primary action |
| `--plum` | `#7a2a78` | Feel ink |
| `--marigold` | `#f3b52f` | Ambition ink (fill only, with ink text) |
| `--line` | `#55607f` | Component boundaries (3:1 or more on paper and desk) |

Why: the desk green and ink blue come from a writing desk, not a product palette; it avoids the cream, serif and terracotta default and the purple to blue gradient. Each ink keeps one meaning: blue for audience and actions, plum for feel, marigold for ambition.

## Type

- Stamp face: `ui-rounded, "Arial Rounded MT Bold", "Hiragino Maru Gothic ProN", "Bahnschrift", system-ui, sans-serif`, weight 800, for the title, section labels and stamps. Identity does not depend on one face: the stamp frames, ink color and slight rotation carry it, so a cross-platform stack is used (no web font, no network).
- Body: `system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`, 17 to 18px, line height 1.6, measure about 64 characters.
- Paste text: `ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace`, for the brief and commands only.
- Scale: 15 / 18 / 24 / 34 / clamp(44px, 9vw, 96px).

## Layout

One sentence: a single column desk with paper objects that overlap a little, widening into two columns only where content pairs up (composer choices and slip; install routes).

Why not the obvious: a landing page would put a hero, a three-feature grid and a call to action; here the composer is the second thing on the page and the principles are a loose stack of cards, not equal tiles.

```
+--------------------------------------------------+
| [skip]                                           |
|  INSPIRED DESIGN (stamped)      [slip + stamps   |
|  Grounded in UX...               illustration]   |
|  Same words. Different designer.                 |
|  [ Write a brief ]                               |
+--------------------------------------------------+
| WRITE A BRIEF                                    |
|  Who is it for?   (stamps x4)   +-------------+  |
|  How should it feel? (x5)       | Your brief  |  |
|  How far should it go? (x3)     | slip        |  |
|                                 | [Copy][Over]|  |
|                                 +-------------+  |
+--------------------------------------------------+
| THIS THEME card with inked dials                 |
| WHAT THE SKILL BELIEVES  index cards, staggered  |
| FROM BRIEF TO HAND-OFF   six stops on a path,    |
|                          ambition stamps S M L   |
| HOW IT WAS TESTED        table on paper          |
| SAME WORDS, EIGHT DESIGNERS  list, Playful=here  |
| INSTALL  two routes, recommended first           |
| QUESTIONS  details/summary                       |
| FOOTER   + 96px clear space for the switcher     |
+--------------------------------------------------+
```

At 320 to 700px the slip moves under the choices and stays sticky-free; the hero illustration shrinks below the text.

## Dimensions

- Visual richness: high, inked illustration and paper. From the brief.
- Motion: medium, short stamp presses on use only. From the brief; nothing moves unprompted.
- Dimensionality: light depth, paper shadows and slight overlaps. From the brief.
- Expression: high, stamped type and tilted paper. From the brief.
- Density: low to medium, roomy reading, the tables kept compact. From the brief.
- Personality: warm, friendly, hands-on. From the brief.
- Interaction: high, stamps to press, slip to copy, questions to open. From the brief.

Habit check: a heavy rounded display face and a monospace output are things this kind of build tends to reach for. Kept: the rounded face is the stamp itself, and monospace is used only for text meant to be pasted. Everything else is derived from the stamp idea.

## Ambition

Balanced, as the brief states.

## Signature moment

The stamp press. Choosing a composer option presses that stamp: it dips and lands with a short ink spread, and its word is printed onto the brief slip in that ink at a slight tilt. When all three are chosen, the slip shows the full brief and the copy button wakes. Source: a brief is paper, and choosing is committing ink. It responds to every change, is interruptible (the next choice just presses again), and never delays the brief text, which updates at once.

Reduced motion: the same ink change and printed words, with no movement; the stamp shows its pressed state instantly.

## Theme

Light only. The paper and ink concept is a light material, and the brief asks for no dark mode. `color-scheme: light` is declared so form controls match. The switcher is tinted ink blue on paper.

## Tell scan (plan)

- Cream, serif, terracotta: avoided (green desk, rounded stamp type, inks).
- Identical rounded cards: principles are index cards, but rotated and staggered with a reason (a stack on a desk); radius is small, like paper.
- Numbered markers: used only on the six steps (a real sequence) and the evidence rounds (real round numbers). The principles are numbered in the source; kept as the source's own numbering, small.
- Tracked all-caps eyebrows: avoided; headings are stamped labels themselves, not eyebrows over headings.
- Hover lift on every card: no; only stamps respond, because they are controls.
- Bounce easing: no; the press uses ease-out.
- Emoji as icons: no.
- Arrow on every link: no.
- Fade-up on scroll: no.
