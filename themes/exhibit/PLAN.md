# Plan: Exhibit theme

Built with the inspired-design skill. Unattended build: every question the process would ask was decided here and recorded.

## 1. Context and mode

- Mode: Create. Policy: Creative freedom (from the brief).
- Audience: curious visitors (students, makers, designers, developers) on laptop or phone, relaxed, who look first for something to touch, then for the idea behind it.
- Wrong expectation to overturn: "design quality is a matter of taste". The page shows that the skill's ideas are rules of judgment you can operate.
- Surface: one page, `themes/exhibit/index.html`. Single job: let a visitor explore how the skill thinks by operating its ideas, then lead them to the examples.
- Content: the full `site-content.md`, every section id once, no added claims. Interactions only re-express what the content says.
- References: none supplied. Nothing borrowed.

## 2. Design authority

Creative freedom, bounded by the theme switcher contract (followed exactly) and the no-network, no-build constraint. Visual language is expressed as CSS custom properties.

## 4. Plan

### Hierarchy and first screen
- First screen: the page name and promise, a one-line instruction ("Every room has a control to try and a placard that says the same thing in words"), and the hall plan: every room as a link. Beginning is obvious: pick any room, or follow "Start at the first room".
- Always visible: a sticky bar with the theme switcher (first control), a "You are in" readout that names the current room, and a "Plan" disclosure listing every room. This is the orientation the brief asks for at every point.
- Last stretch of the page is the exit: examples as the largest links on the page, then the comparison, themes and credits.

### Flows and states
- Explore any order: plan links, sticky "Plan" list, or plain scrolling. Each room ends with "Next room" so the route is also linear for those who want it.
- Arrival with `#section-id`: nothing is hidden, so the section is in view; the "You are in" readout and plan mark it on load.
- Not yet tried vs tried: each room on both plans shows "not tried" or "tried" (text plus a filled or empty mark). Kept in `sessionStorage` inside try/catch; if storage fails it lives in memory for the visit and nothing breaks.
- JavaScript off: every placard, table, list, command and link is in the HTML. Apparatus panels are hidden without JS (`html.no-js`), since their controls would do nothing; the placard carries the meaning in words.
- Reduced motion: knob and indicators change instantly, specimens crossfade, view transition reduced to a short crossfade.
- Copy command: "Copied" on success; on failure "Copy failed. Select the text and copy it." with the command text selected. Announced in a polite live region.
- Storage unavailable: switcher still navigates; tried marks stay in memory.
- 390 px with touch: rooms stack apparatus above placard; controls are at least 44 px tall.

### Concept
Organizing idea: **a hands-on science hall, where each idea of the skill is a room with an apparatus you operate and a placard that says the same thing in words.** The placard is how real hands-on exhibits make an interaction's meaning available to everyone, which is exactly the brief's text-equivalence rule.
- Composition: each room pairs a dark apparatus slab with a white placard, side by side on wide screens and stacked on narrow ones. Rooms without a meaningful interaction get a placard only, so no control exists for novelty.
- Type: museum signage. One family, Archivo, using its width axis: expanded heavy cuts for room signs, normal width for placards.
- Color: wings of the hall are color coded, as museums do for wayfinding. Each color means one wing, always paired with the wing's name.
- Imagery: drawn in code (CSS and inline SVG) as apparatus parts: knobs, switches, meters, specimen pages. No photography is needed.
- Behavior: controls respond at once with a physical feel (a knob turns to a detent, a switch throws), and a readout states the result in words, in a live region.

### Divergence (three directions)
1. **Hands-on hall** (subject's people and rituals: how curious people learn in science centers): rooms with apparatus and placards, a hall plan, wing colors. Chosen.
2. **Specimen drawers** (objects and materials): a cabinet of pull-out drawers, each holding an idea as a labeled specimen. Runner-up: strong discovery, but drawers hide content behind opening, which works against "always oriented" and JS-off reading.
3. **The brief's journey** (process over time): a single brief travels a track through the six steps, picking up decisions at each stop. Not the obvious metaphor, but it forces one linear order, while the brief asks to explore in any order.

Chosen on fit: the hall keeps every room visible and reachable in one step, which serves "exploratory but not disorienting", and the placard solves the text-equivalence requirement inside the concept rather than as an add-on.

### Rooms and apparatus (each teaches only what the content says)
| Wing | Room (id) | Apparatus | What it teaches |
| --- | --- | --- | --- |
| Entrance | `introduction` | The hall plan | Where everything is; begin anywhere |
| Ideas | `what-it-is` | Placard only | Plain facts need no control |
| Ideas | `philosophy` | Three switches for the three disciplines holding up one platform | "All three are essential, and none excuses a failure in another" |
| Process | `how-it-works` | Job selector driving a process-depth meter, beside the six steps | "The process scales to the job" |
| Process | `ambition` | **The ambition knob** (signature) with a specimen page, plus a word sorter | Ambition changes how far the signature moment goes, never what gets built; inferred only from words about stakes or scale |
| Process | `modes` | Mode selector over a specimen | What each mode does to existing work |
| Process | `design-systems` | Policy selector over a token tray with one gap | Strict reports a gap; controlled extension labels an addition; creative freedom defines new tokens |
| Process | `quality` | Three gate groups, each set to Pass, Needs work or Not verified | The fixed order; a later group never excuses an earlier failure |
| Workshop | `installation` | Copy buttons on every command | Commands are copyable exactly |
| Workshop | `compatibility` | Placard and table only | Reference data, read not played |
| Exit | `examples`, `about-these-themes`, `credits` | Doorway links | Where to go next |

Each apparatus is a set of native buttons (`aria-pressed`) or radio inputs inside a labeled group, with a live readout. The knob is a radio group of three detents drawn as a dial; arrow keys move between detents natively.

### Palette (Creative freedom)
| Token | Value | Role |
| --- | --- | --- |
| `--wall` | #E9ECEF | page background: a cool gallery wall, not cream |
| `--ink` | #15181D | text, borders of placards |
| `--placard` | #FFFFFF | placard surface: the reading object |
| `--slab` | #1E232B | apparatus surface: the object you operate |
| `--slab-ink` | #E9ECEF | text on apparatus |
| `--signal` | #FFC83D | active control, knob pointer, "tried" mark (on dark only) |
| `--wing-entrance` | #5A6270 | entrance wing |
| `--wing-ideas` | #C2412A | ideas wing |
| `--wing-process` | #2448B8 | process wing |
| `--wing-workshop` | #17734A | workshop wing |
| `--wing-exit` | #7A4FB0 | exit wing |
| `--focus` | #0A5BD8 outline with white halo | focus everywhere |

Why: science halls paint apparatus in enamel colors against neutral walls so the things you touch stand out; here the signal yellow appears only on what you operate. Wing colors are wayfinding, each always paired with its name. All text pairs checked to at least 4.5:1.

### Type
- Archivo variable (OFL), one woff2 subset, about 89 KB, weights 400 to 850 and widths 100 to 125 used. `font-display: swap`, preloaded; fallback Arial with metric overrides, so text shows at once.
- Roles: room signs at width 125, weight 800, clamp 2 to 3.4 rem; page name up to 6 rem; placard body 1.0625 rem, weight 400, line height 1.6, measure about 62 characters; labels and readouts at width 110, weight 600. Code in the platform monospace stack.

### Layout
Concept: a hall you walk through, rooms laid out as apparatus beside placard, with a plan at the door.

```
[skip][Theme: Exhibit v]      You are in: Ambition   [Plan v]
+--------------------------------------------------------+
| INSPIRED DESIGN (huge, expanded)      | HALL PLAN      |
| promise + how to begin                | [rooms grid]   |
+--------------------------------------------------------+
| PROCESS WING . Ambition                                 |
| +----------------------+ +---------------------------+ |
| | apparatus (dark)     | | placard (white, text)     | |
| | knob + specimen      | | full content              | |
| +----------------------+ +---------------------------+ |
|                                    Next room: Modes     |
+--------------------------------------------------------+
| EXIT: examples as large doorways, comparison, themes    |
```
Alignment: one 1200 px column; apparatus and placard share top edges; wing labels sit on the left content edge.

### Ambition: Showpiece
From the brief. The centerpiece is the hall of operable rooms, led by the ambition knob.

### Signature moment
The ambition knob: a large dial with three detents (Quiet, Balanced, Showpiece). Turning it changes how far the signature moment goes on a specimen page, while a counter of what gets built stays fixed ("Built: the same 5 parts"). It comes from the hands-on hall (a dial you turn to see a principle) and from the content's own sentence. It responds to click, touch, and arrow keys. Reduced motion: the pointer jumps to its detent and the specimen crossfades.

### Theme
Light only. A gallery-wall appearance is the identity, and the contract does not require dark mode; the apparatus already gives dark surfaces. Stated as a decision.

### Motion
Functional and expressive only: knob rotation (220 ms), switch throws (160 ms), specimen crossfades (200 ms), meter fills (300 ms). No scroll-triggered reveals. One entrance moment: the plan's rooms light in reading order on first load, 40 ms apart, under 600 ms in total, content readable throughout, skipped under reduced motion.

### Default check
- Dark slab plus white placard: would I do this elsewhere? Only because the concept needs "operate" and "read" to look different. Kept, with that reason.
- Wing colors: tied to wayfinding with names; kept.
- Uppercase labels: limited to wing names on signage, not above every heading; room signs are sentence case.
- Cards: placards are the concept's reading object and appear once per room, never nested.
- Numbered markers: only on the six process steps and the three gate groups, which are real sequences.
- Changed after this check: dropped a planned "drag the knob" gesture as the only way to turn it; detents are plain radio options, with the drag removed entirely to avoid a pointer-only path.

### Tell scan of the plan
- Floor: none planned; contrast, focus, names and states are specified above.
- Reflex: uppercase wing labels (reason: museum wayfinding signage, one per room, not one per heading). No gradients, glows, card grids, fade-ups, bounce or arrows on every link.
