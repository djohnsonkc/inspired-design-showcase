# Plan: Halfwheel booking

Mode: Create. Policy: Creative freedom (from the brief). Ambition: Balanced (stated in the brief). Deliverable: one clickable prototype page. Unattended build, so every decision below was made and recorded here rather than asked.

References: the brief gives none, so there is no Borrowing note. Everything comes from the brief's subject (a one-mechanic drop-off shop).

## How it works

Surface: one booking flow. Its one job: book a drop-off slot for the right service without calling.

Flow, four steps, each its own view with a URL hash (`#service`, `#time`, `#details`, `#review`) so the phone's back button steps back without losing anything:

1. **Service.** Seven choices with price and usual turnaround on every row, visible before anything else is asked. "Not sure" opens a box to describe the problem and says inspection is free. E-bike says to bring the charger.
2. **Drop-off time.** Next 10 open days (Tuesday to Saturday) as a 5 by 2 grid that reads like two shop weeks. First day with space is preselected. Slots every 30 minutes, 8:00 to 11:00, each saying how many of its 3 spaces are open; full slots are shown and disabled. A full day shows an empty state with a button to jump to the next open day. Shows "usually ready" for the chosen service.
3. **Details.** Name, phone (required), email (optional), bike type (six large options; e-bike preselected when the service is the e-bike diagnostic), note.
4. **Review.** The repair tag at full size, each line with its own Change button. One action: "Book drop-off". Secondary: Back, and Start over (asks before clearing).

States: nothing chosen (brief's error text), full day, slot filled during booking (a clearly labeled prototype switch makes the chosen slot fill on confirm; the flow returns to step 2 with the brief's message, keeping every other entry), validation errors, pending (short "Booking..." state), success, 390 px, entries kept across Back, browser back and reload (sessionStorage).

Errors: inline under the field, with an icon and text (not color alone), `aria-invalid` and `aria-describedby`; on submit, focus moves to the first problem and a live region announces how many things to fix. Copy is the brief's own wherever it gives one.

Focus: each step change moves focus to the step heading and updates the page title.

## Concept

Three directions considered:

1. **The repair tag** (the subject's objects). When you hand a bike over, the mechanic ties a paper tag to the handlebar and writes what it needs, when it came in and who to call. The booking fills in that tag as you go; booking it stamps the tag with your reference.
2. **The counter conversation** (the subject's rituals). The flow as the mechanic's questions at the counter, answers stacking up as a transcript.
3. **The service board** (the subject's mechanism). The shop's week schedule as a pegboard: each slot a row of three hooks, bikes hanging where the slots are taken.

Chosen: **the repair tag**. It is the one object the rider and mechanic both hold, it doubles as the running summary and the review step (so "review" costs nothing extra), and it makes the confirmation feel like handing the bike over. Runner-up: the counter conversation, which matches "talking to the mechanic" but turns a fast form into a slow chat and is the first obvious metaphor. The service board survives as a detail: each slot shows its three spaces.

How it shows:
- Composition: task on the left, the tag hanging on its string at the right (desktop); on phones the tag sits above each step in a compact form and opens fully at review.
- Typography: the tag's printed labels in a condensed shop-sign face; everything people read and type in a highly legible humanist face.
- Color: manila card for the tag, steel-grey shop floor, workshop green for go, stamp-pad violet only for the stamp, red only for errors.
- Content and voice: short plain sentences in the shop's "we", the way the mechanic would say it at the counter ("Not sure? Tell us what it is doing. Inspection is free.").
- Behavior: values are written onto the tag as they are chosen; the stamp lands on success.

## Visual language (Creative freedom)

Palette, each with one role:
- Shop floor `#e6e9e7` page, `#f7f8f7` panels: cool grey like a workshop floor, so the warm tag is the only warm thing on screen.
- Ink `#1c2226` text; `#4a5358` secondary text.
- Manila `#ecd9a8` tag card, tag ink `#2a2417`, printed labels `#5c4a22`.
- Workshop green `#145c47` primary actions and selected state (white text on it).
- Stamp violet `#3d3a8f` the booked stamp only.
- Error red `#b3261e` errors only, always with an icon and text.
- Rule `#6b757a` input and option borders (3:1 or more on both the floor and white panels; `#7d878c` was first choice but fell just under 3:1 on the floor).

Type:
- Barlow Condensed 600 and 700 (OFL, self-hosted): headings, the tag's printed labels, prices, the stamp. Condensed shop-signage face that fits long labels in a narrow tag. Role: what is printed.
- Atkinson Hyperlegible 400 and 700 (OFL, self-hosted): body, options, inputs, phone numbers and the reference code. Made for low-vision legibility; tells 0 from O and 1 from l, which matters in phone numbers and HW codes read on a phone at a counter. Role: what is read and typed.
- Scale (px): 15 labels, 17 body, 20 option names, 28 step headings (desktop 34), 22 prices. Tabular figures for prices and times.
- Budget: 4 woff2 files, about 80 KB total, `font-display: swap`, body regular preloaded; fallbacks are size-adjusted Arial and Arial Narrow.

Layout: the task column and the tag share one top edge; the tag is a separate object, not a card in the flow.

```
+-----------------------------------------------------------+
| (half wheel) Halfwheel Bike Repair   412 Linden St  hours  |
+-----------------------------------------------------------+
| Book a drop-off repair                 |        |          |
| 1 Service  2 Time  3 Details  4 Review |     .--o--.       |
|                                        |    | REPAIR TAG |  |
| What does the bike need?               |    | SERVICE __ |  |
| ( ) Flat tire repair      $15 same day |    | DROP-OFF _ |  |
| ( ) Brake adjustment      $25 same day |    | READY ____ |  |
| ...                                    |    | NAME _____ |  |
| ( ) Not sure: inspection free          |    | PHONE ____ |  |
| [ Continue to drop-off time ]          |    '-----------'   |
+-----------------------------------------------------------+
| Prototype note and "make my slot fill" switch              |
```

At 390 px: header in two short lines, compact tag (only filled lines) above the step from step 2 on, options full width, day grid stays 5 columns, slots 2 columns.

Theme: light only. The tag is a paper object and the page is used briefly in daylight or a garage; one well-checked theme beats an unchecked second one in a prototype. `color-scheme: light` so form controls match. Dark mode is a hand-off suggestion.

## Signature moment

The repair tag. Each choice is written onto it (the value fades in and a short ink underline draws under it), so people watch their booking take the shape of the thing the mechanic will tie to their bike. On booking, a violet "BOOKED" stamp with the HW reference lands on the tag with a short press (scale and settle, 300 ms). Reduced motion: values and stamp appear with a crossfade, no scale or movement. Step changes slide 12 px in the direction of travel with a 200 ms fade; reduced motion makes them instant.

## Check against defaults

- Manila tag with cool grey floor: would I pick it for another product? No; it is the tag's own material. The cool floor was chosen to avoid the warm-cream page reflex.
- Tracked caps labels on the tag: a Reflex tell in general; kept only on the tag because they reproduce a printed form, and nowhere else.
- Options as rows with rules, not rounded cards: a price board you can scan down; no cards inside cards.
- Buttons name the next thing ("Continue to drop-off time", "Book drop-off"), no "Submit", no arrows.
- No middle-dot meta, no eyebrow labels on headings, no emoji, no badges; slot capacity is plain text plus three small marks.
- Numbered steps are a real sequence.
- Changed during the check: dropped a sticky mobile action bar (it would cover focused fields) and a handwriting face for tag values (read as cute; brief says friendly but not cute).
