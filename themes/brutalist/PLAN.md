# Plan: Brutalist theme

Skill: inspired-design (step 4 plan, written before the build). Mode: Create. Policy: Creative freedom for the page; Strict for the shared switcher. References: none (the brief names none). Unattended, so the directions below were chosen, not offered.

## Hierarchy and flows

- Primary job: make the claims land bluntly, and get to the install command without friction.
- First screen: the title at poster size, the tagline, "Same words. Different designer.", the CSS switch, and a plain numbered contents list in which "Install" is the one highlighted entry.
- Flows: read top to bottom; jump by the contents list or any section tag; compose and copy a brief; copy the install command; follow theme links; switch theme with the shared switcher.
- States: composer empty, partly filled, filled, copied, copy failed, reset (exact manifesto wording); copy command copied and failed; CSS on and off; arrival at `#<id>` (that section's tag lights up); hover, focus, active, disabled; mobile; reduced motion.

## Concept

**View source.** The raw materials of the web, left exposed and turned up to full volume: the browser's default serif and monospace, default link blue and visited purple, the default `<mark>` yellow, the default button grey, fieldsets with legends, tables with borders. Each section shows its own opening tag (`<section id="manifesto">`), and that tag is a real link to the section. Nothing is decorative costume: every exposed thing is the actual mechanism the page runs on, and it still works.

- Composition: full-bleed, left-aligned, heavy 6px rules between sections, no cards, no radius, no shadow.
- Type: default faces at poster scale for headings and claims; monospace only where the text is code, markup or a control.
- Color: the browser's own palette, nothing invented.
- Content: the seven claims set as shouted, highlighted headlines.
- Behavior: native controls, enlarged; instant state changes.

## Three directions

1. **View source** (chosen). The page as exposed web material: defaults, tags, native controls. Fits the brief's "raw materials of the web left exposed on purpose, and each exposed thing still works" literally, and it argues "no house style" by using the one style nobody designed.
2. **Photocopied protest poster** (runner-up). Xeroxed broadsheet: huge condensed type, stamped claims, cut-and-paste blocks. Loud and blunt, but it leans on texture and a display face that would need bundling, and its rawness is a borrowed look rather than the page's own material.
3. **Béton brut** (discarded). Concrete greys, exposed grid as rebar, stencil labels. The first thing a reasonable designer reaches for when told "brutalist"; it is an architecture costume with no relation to the content.

## Palette (each the browser default it came from)

| Color | Role | Why |
| --- | --- | --- |
| `#ffffff` paper | Canvas | The default canvas |
| `#000000` ink | Text, rules, borders, focus ring | The default text |
| `#0000ee` link | Unvisited links (9.4:1) | The default link color, recognizable as a link instantly |
| `#551a8b` visited | Visited links | The default visited color |
| `#ffff00` mark | The claims, the install command, the loud buttons, the current theme, hover, :target | The default `<mark>`; it says "this is the point" |
| `#e9e9ed` face | Secondary buttons, label cells, empty and partial output | The default button face |
| `#c00000` error | Copy failed text (5.9:1) | Failure must read as failure; paired with words |
| `#595959` | Disabled button text and dashed border (7:1) | Disabled still readable |

Switcher tint: black background, white text, yellow accent (all far above the contract's ratios).

## Type

- `"Times New Roman", Times, "Liberation Serif", serif`: headings, claims and body. The default face, set at 20px body and up to 272px for the title, 700 weight for headings, tight negative tracking at display size.
- `"Courier New", Courier, "Liberation Mono", monospace`: section tags, the install command, the brief output, buttons, legends and labels. Used only where the text is literally code, markup or a control.
- No bundled fonts: the identity is the platform default, so the fallback is the design. Performance budget: zero font files.

## Layout

One sentence: a single raw column of full-width sections divided by thick rules, each announcing its own tag, with poster-size type doing the hierarchy instead of boxes. Chosen over a centered marketing layout because the obvious structure is the polite default the brief refuses.

```
<header id="opening">
INSPIRED
DESIGN
Grounded in UX. Elevated by...      (italic)
[Same words. Different designer.]   (mark)
[ Turn off this page's CSS ]  CSS is on.
+-- Contents ---------------------------+
| 1. This theme       5. Same words...  |
| 2. What the skill.. 6. Write a brief  |
| 3. From brief...    7. [Install]      |
| 4. How it was...    8. Questions      |
+---------------------------------------+
====================================== 6px rule
<section id="manifesto">
What the skill
believes
--------------------------------------
1  [Teach design judgment,]
   [not design taste.]
   paragraph ...
--------------------------------------
...
<section id="install">
Install
+======================================+
| npx skills add https://...           |  (yellow, 6px border)
+======================================+
[ Copy command ]
...
<footer id="footer">  (black)
```

Alignment: one left edge (the gutter) for everything; claim numbers in a left column at wide widths, stacked above at narrow. The evidence table becomes stacked labeled rows under 720px.

## Dimensions

- Visual richness: medium. Browser defaults at full volume; no imagery, no texture.
- Motion: low. Instant state changes; one 420ms yellow flash on the brief output when it updates. Brief says low.
- Dimensionality: flat. No shadows, no radius. Brief says flat.
- Expression: very high. Default type at poster scale, shouted highlighted claims.
- Density: medium to high. Tables and lists left whole, not chopped into cards.
- Personality: loud, blunt.
- Interaction: direct. Native radios, buttons and links, nothing hidden behind hover.
- Habit check: Times and Courier are not families this skill reaches for; they are chosen because they are the browser defaults the concept exposes. Yellow on black and white is justified as the default `<mark>`.

## Ambition

Balanced (stated in the brief).

## Signature moment

**The CSS switch.** A loud button near the top: "Turn off this page's CSS". It disables the page's own stylesheet; the page falls back to the browser's unstyled rendering and every link, control and state still works. Pressing it again ("Turn this page's CSS back on") restores the design. Source: the concept itself, and the manifesto's claim of no house style; it is the most honest possible demonstration that the look is a choice laid over working structure. It responds to use only. Reduced-motion version: identical, because the change is instant and nothing animates. The button keeps focus and is scrolled into view after the change, and a status line announces "CSS is off." or "CSS is on.".

## Theme

Light only, `color-scheme: light`. Reason: the concept is the browser's default rendering, which is a white canvas; a dark variant would be a designed reinterpretation, not the raw material. The switcher's tint is set to match.

## Tell scan (plan)

- Near-black with one acid accent: avoided; the base is white, and yellow is the default `<mark>`.
- Newspaper pastiche (rules, zero radius, dense): the rules and zero radius are present. Reason: they are the default `<hr>`, table and fieldset borders the concept exposes, not a newspaper reference.
- Numbered markers: used on the seven principles, six steps and contents. Each is an ordered list in the manifesto, so numbers carry information.
- Monospace for small labels: used only on text that is markup, code or a control.
- Everything centered, identical cards, three-column features, gradient hero: none.
- One word of the headline highlighted: not used; whole claims are highlighted because each is a claim.
- Fade-up on scroll, hover lift, `transition: all`: none.
