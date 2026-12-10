# Plan: Tidewell homepage

Mode: Create. Policy: Creative freedom (from the brief). Ambition: Showpiece (stated in the brief). Unattended build: every choice below is decided and recorded, not asked.

No inspiration references were given, so there is no "Borrowing" note. The direction comes only from the brief.

## How it works

- Surface: one marketing homepage. Job: show how the six parts connect so an engineer can see where their work fits, then book a demo.
- Hierarchy: headline and subhead, then the system map as the hero itself (visible on the first screen at 1280), then where existing tools fit, governance (for leaders), the same explanation as text ("Docs"), and the demo request.
- Primary action: "Book a demo" (solid ink button, header and hero, goes to the demo form). Secondary: "Read the docs" (text link, goes to the in-page architecture reference, which says full docs are outside this example).
- Flows and states:
  - Explore: no part selected (all flows visible, prompt to pick a part or start the walkthrough) and one part selected (its edges highlighted and labeled on the map with what crosses them; the panel lists each connection in and out with the reason). Pointer, touch and keyboard all use real buttons. Escape clears. The selection is kept in the URL (`?part=store`).
  - Walkthrough: "Walk through the six parts" steps Ingest, Store, Transform, Catalog, Govern, Serve with previous and next (a real sequence, so "2 of 6" is honest).
  - Flow animation: on by default, with a visible pause control; paused off screen and in hidden tabs. Reduced motion: starts paused (arrowheads already show direction; labels and panel carry the reasons), with an opt-in play button.
  - JavaScript off: the map is hidden and a plain text flow summary shows in its place; the Docs section carries everything.
  - Demo form: inline validation, first error focused; on submit it says plainly that this is a design example and nothing was sent (no fake success).
  - Mobile 390: the map recomposes to a vertical layout (data flows down, control plane to the right, Transform to the left), not a shrunk wide map.

## Concept

**A hydrographic chart of the data.** Tidewell is about tides and wells, and nautical charts are the subject's own world: they show where water goes, and print regulatory information (restricted areas, cables, rules) in magenta. Here the data plane is the charted water, a shallow-blue band where data visibly moves; the control plane (Catalog and Govern) sits above it, and policy lines are chart magenta, because they are the rules. Every line on the map is labeled with what crosses it, like a chart labels its channels.

- Composition: a two-band schematic, data plane below, control plane above, Transform beneath Store as a loop.
- Typography: one family, Instrument Sans (variable width and weight). Upright for parts and prose; italic for what flows along a line, following the chart convention that water features are lettered in italic.
- Color: chart paper, ink navy, shallow-water blue, channel blue for data, chart magenta only for governance.
- Content: the brief's six parts and their connections, word for word where possible.
- Behavior: packets move along the data lines; metadata moves slower along dashed lines; selection explains.
- Motion language: continuous but slow and sparse; selection changes are 200 ms fades. No scroll reveals.
- Assets: no photography; the map is drawn in SVG from one data model. Only the font is downloaded.

## Divergence

1. **Hydrographic schematic** (the mechanism): a live two-plane map; select a part to see each connection and its reason. **Chosen.** It shows the whole system at once and lets an engineer find their part, which is the job.
2. **Follow one record** (process over time): a scroll story following one order event from an app to a dashboard, one chapter per part. **Runner-up.** Good for a first minute, but it hides the whole system until the end and is poor to revisit. Its stepwise idea survives as the walkthrough.
3. **Your stack, rewired** (people and rituals): the visitor picks the tools they have and sees where each lands. Not the obvious metaphor, but it would need third-party product names (ruled out by the brief) and asks for setup before explaining anything.

## Palette

| Token | Value | Role and reason |
|---|---|---|
| `--paper` | #F4F6F3 | Page background: cool chart paper, not cream. |
| `--ink` | #13233A | Text, primary button, selected part. Navy chart ink. |
| `--ink-2` | #46566B | Secondary text. |
| `--shallow` | #DDEBF1 | Data plane band, like charted shallow water. |
| `--channel` | #0E5C84 | Data lines and packets; links. |
| `--slate` | #56677B | Metadata lines (dashed). |
| `--magenta` | #9E1F6B | Policy lines and the governance section only. One meaning: rules. |
| `--land` | #ECE5D2 | Outside systems (your sources and your tools), as land on a chart. |

## Type

- Instrument Sans Variable (OFL), self-hosted, latin subset, two files (upright and italic), about 120 KB total, `font-display: swap`, upright preloaded. Fallback: Arial with metric overrides measured in a render.
- Scale: hero 64/1.0 bold at 95% width; section heads 36/1.1 semibold; body 18/1.55; small 15; map labels 15 bold names, 13 italic flow labels. Map names narrow to 85% width on mobile so they fit.

## Layout

The obvious structure is a hero, three feature cards and logos; the brief rules it out because it explains nothing. Here the map is the hero.

```
[Tidewell]   How it connects  Your tools  Governance  Docs   [Book a demo]
Every part of your data,      | Tidewell moves data ... all the way.
connected.                    | [Book a demo]  Read the docs
+-----------------------------------------------------------------------+
| key        CONTROL PLANE    [Catalog] - - - - - [Govern]               |
|                               :    :             |    |                |
| [Sources]==>[Ingest]=====>[Store]============>[Serve]==>[Your tools]  |
| ~~ data plane band ~~~~~~~~~~  ^v                                      |
|                            [Transform]                                 |
+-----------------------------------------------------------------------+
[Pause flow] [Walk through]          | Panel: selected part, in and out
Your tools fit  |  rows: open tables, SQL, Python, orchestration
Governance      |  Catalog -> Govern -> Store and Serve, in magenta
Docs: six rows, one per part, each with "Show on map"
Book a demo: what you get | form
```

Alignment: one 1200 px content column, a 5/7 split for text sections. On mobile the map runs top to bottom.

## Signature moment

Watching data move through the map, and on selecting a part, seeing its lines brighten and label themselves with what crosses them and why. From the subject: it is literally how the product works. Reduced motion: packets stay still; arrowheads, labels and the panel carry everything.

## Theme

Light only, `color-scheme: light`. The concept is a paper chart; one theme keeps every contrast pairing checkable. Dark mode is listed as a suggestion in the hand-off.

## Default check

- Navy button on light paper: would fit any product, but here it is chart ink, and magenta is reserved for governance, so the action does not borrow the rules color.
- One sans family: kept, but the italic carries a role from charts, and the width axis does functional work on mobile.
- Tells scanned: no gradient, no cards grid, no eyebrows above every heading, no stats hero, no fade-up reveals, no arrows on every link. Numbered steps appear only in the walkthrough, which is a sequence.
