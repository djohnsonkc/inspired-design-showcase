# Plan: Merrow Basin grid overview console

Mode: Create. Policy: Creative freedom (from the brief). Surface: one console screen, clickable prototype. No inspiration references were given, so there is no Borrowing note.

## How it works

- Job: spot an abnormal condition and acknowledge its alarm within seconds.
- First screen (1280 px): an annunciator strip across the top, the alarm list on the left with the highest-severity unacknowledged alarm already selected and its detail open beneath it, system state on the right. Nothing needs scrolling to find or acknowledge the top alarm.
- Alarm order is stable: severity, then newest first. Acknowledging never reorders rows under the operator's hand; the row steps down visually instead.
- Flows: scan the strip; select an alarm (click, or arrow keys in the list); acknowledge (button in the detail, or the A key while the list has focus); filter by severity and "unacknowledged only"; open a zone's detail from the zone table; jump from a strip window to the panel it summarizes.
- States: normal (dark windows, plain values); unacknowledged (lit window, filled severity mark, "Unacknowledged" text); acknowledged (outlined window, outlined mark, "Ack R. Osei 14:04:12"); stale (dotted box, clock glyph, "Stale 41 s", age counts up); lost telemetry (hatched cell, "No data", "Lost since 13:39:50"); no active alarms (all-clear message and last cleared time); overflow (alarm flood of 28, list scrolls inside its panel, counts stay visible); filter no-results. A labeled prototype bar switches scenario (Current shift, Alarm flood, All clear), pauses the simulation and resets acknowledgements.

## Concept: dark until something is wrong

Derived from the control room's own instrument, the annunciator panel: windows stay dark while the plant is normal, light when a point goes abnormal, and drop to a steady state once someone acknowledges. Everything normal is rendered in quiet greys with no color at all; color, fill and weight are spent only on abnormal conditions, so the abnormal is the only thing that can draw the eye.

- Composition: one strip of seven windows (Frequency, Load, Reserve, Interties, Lines, Telemetry, Forecast) states the whole grid in one line; dense panels below give the numbers.
- Type: a hyperlegible face for distance reading; a matching mono for live values so digits never shift.
- Color: absent from normal. Three severity colors, each paired with a shape and a word.
- Behavior: lit to outlined on acknowledgement is the one designed transition.
- Motion language: Functional. No blinking, no pulsing, no animated charts. Assets: none beyond fonts.

Divergence (unattended, chosen and recorded):
1. Annunciator board, from the subject's objects (chosen). Best fit for "abnormal stands out against a settled normal", and scales to 390 px as a two-column grid.
2. Single-line diagram, from the grid's mechanism (runner-up). Shows topology well, but a schematic competes with the alarm list for attention and does not reflow to 390 px without losing meaning.
3. Shift log ledger, from the operators' ritual of handover. Good for supervisors, weak for the three-second scan.

## Palette (dark only)

Pure neutral greys, not tinted: alarm colors must read true, and the room is dimmed.
- Ground #24272a, panel #2c3034, raised row #383d42, rules #4a5056 (dividers only).
- Text #e6e8ea, secondary text #b4b9be (both above 7:1 and 4.5:1 on panel).
- High #ff7a5c, Medium #f0b429, Low #8fb8ff. Used as fills with near-black text when lit, as 2 px outlines when acknowledged, never as the only signal.
- Focus: 3 px white ring with a dark gap, distinct from every state.

## Type

- Atkinson Hyperlegible Next 400 and 700: labels and text. Chosen for character distinction (0/O, 1/l/I) at reading distance and for low-vision legibility.
- Atkinson Hyperlegible Mono 500 and 700: live numeric values and times, tabular by construction.
- Compact scale for a dense tool: 13, 15, 17, 22 px. Hierarchy from weight and position; no display sizes, no hero numbers. Budget: 4 woff2 files, about 45 KB, font-display swap, metric-adjusted fallback to system sans.

## Layout

Two columns sharing one top edge; the alarm side is the lead.
```
+--------------------------------------------------------------+
| Grid overview  Representative data   14:03:22  R. Osei  2 unack|
+--------------------------------------------------------------+
| [Freq][Load][Reserve][INTERTIES][LINES][TELEMETRY][Forecast] |
+-------------------------------+------------------------------+
| Alarms  All High Med Low [ ]U | Frequency band scale         |
| > 14:02:11 High  Calder 93%   | Load, forecast, capacity     |
|   13:58:40 High  Brannock 94% | Interties (bar to limit)     |
|   13:41:05 Med   Wyeth 52-14  | Lines near limit             |
|   13:20:17 Low   Wind West    | Zones (open detail)          |
| Detail: text, value, limit    | Generation mix               |
|   [Acknowledge]               |                              |
+-------------------------------+------------------------------+
| Prototype: scenario, pause, reset                             |
```
At 390 px: header, strip as two-column grid, alarms and detail, then state panels stacked; tables reshape to two-line rows.

## Ambition and signature

Ambition: Balanced (field blank; no stakes words; "serious" and "calm" are personality). Signature moment: the annunciator strip, where acknowledging an alarm turns its lit window to an outlined one, so the operator sees the board settle. 200 ms fill fade; with reduced motion, instant. The strip windows are links to the panel each summarizes.

Theme: dark only. The room is dimmed and the brief's setting is fixed; a light theme would add glare. No toggle.

## Default check

- Dark background: justified by the dimmed room; mid grey rather than near-black, chosen for alarm contrast, not mood.
- Mono for values: functional (stable digits), not decorative labels.
- Strip of windows could read as KPI tiles: they carry no big numbers and are dark when normal; their only job is state.
- Changed: dropped a load line chart (adds motion and noise, no decision depends on it); dropped pills for severity in favor of shape plus word.
