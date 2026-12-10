# Design brief: Operations

Use the inspired-design skill.

## Who
- Readers or users: grid operators on shift in the control room of the Merrow Basin Grid Authority (fictional). They scan first for anything abnormal: alarms, frequency, and any line or substation near its limit. Shift supervisors scan for the overall picture and who has acknowledged what.
- Expertise, environment, device, time pressure: highly trained; 12-hour shifts; large desktop monitors at 1280 px and wider, in a dimmed room; long periods of calm with sudden time pressure during events.
- What they already know and expect (including wrong expectations you need to overturn): they know the grid intimately and expect standard power system terms (MW, Hz, kV, N-1). They distrust anything that looks like a marketing dashboard.
- Accessibility needs beyond WCAG 2.2 AA, if any: status never conveyed by color alone (some operators have color vision deficiency); readable at a distance; no animation that competes with alarms; reduced motion respected.

## What
- Product or feature: a live overview console for the regional transmission grid.
- Surfaces in scope: one console screen (a static prototype with representative data and working interactions).
- * Single most important job, per surface: let an operator spot an abnormal condition and acknowledge its alarm within seconds.
- * Real content and data (representative data, labeled as such on the page):
  - System frequency: 59.97 Hz (normal band 59.95 to 60.05 Hz).
  - System load: 6,842 MW; forecast peak today 7,310 MW at 17:00; available capacity 8,120 MW; reserve margin 11.1 percent.
  - Generation mix now: gas 2,960 MW, wind 1,740 MW, nuclear 1,100 MW, hydro 520 MW, solar 410 MW, coal 112 MW.
  - Zones: North (1,920 MW), East (2,240 MW), South (1,610 MW), West (1,072 MW).
  - Interties: Halvern tie 340 MW import (limit 600); Ostrander tie 180 MW export (limit 400); Calder tie 510 MW import (limit 550).
  - Lines near limit: 345 kV Brannock to Ellery, 94 percent of rating; 138 kV Pell Creek to Wyeth, 88 percent.
  - Active alarms:
    - 14:02:11, High: "Calder tie at 93% of limit. Review import schedule."
    - 13:58:40, High: "345 kV Brannock to Ellery loading 94%. N-1 contingency violated if Ellery T2 trips."
    - 13:41:05, Medium: "Wyeth substation breaker 52-14 failed to report status. Last good value 13:39:50."
    - 13:20:17, Low: "Wind forecast revised: West zone output expected to fall 210 MW by 15:00."
  - Acknowledged by: alarms show the operator initials and time once acknowledged (current operator: R. Osei).
- Primary tasks and flows: scan system state; open an alarm's detail; acknowledge an alarm; filter alarms by severity; see a zone's detail.
- States that matter: normal; one or more unacknowledged alarms; alarm acknowledged; stale data (a value not updated for more than 30 seconds); lost telemetry for a substation; no active alarms; overflow (many alarms at once).

## Why
- Problem being solved, and what people do today without this: operators piece the picture together from separate screens and lists, and alarms compete for attention.
- Desired user and business outcomes: faster recognition of real problems, fewer missed or late acknowledgements.
- What it must NOT become (and why): a decorative dashboard with gradients, glowing charts or large hero numbers, because visual noise delays recognition of the one thing that matters.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Calm but not sleepy.
  - Precise but not cluttered.
  - Serious but not grim.
  - Dense but not hard to read.
- The one thing that should make it unmistakably this product: abnormal conditions stand out instantly against a settled normal state.
- Ambition:
- Desired emotional response, per audience: operators feel in control; supervisors feel informed.
- Visual qualities to embrace or avoid: avoid anything that draws the eye without meaning something.

## How (optional)
- Mode: Create
- Deliverable: clickable prototype
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; all assets in `assets/` with a `LICENSES.md`. Data may be simulated in script but must stay representative of the values above.
- Visual character and density, per surface: high density for expert use at desktop width; usable but simplified at 390 px.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- An operator can find the highest-severity unacknowledged alarm within three seconds.
- An operator can acknowledge an alarm by keyboard alone, and the acknowledgement shows who and when.
- Stale and lost telemetry are visibly different from normal values, without relying on color.
- The page states that the data is representative.
- WCAG 2.2 AA; no horizontal page scrolling at 390 px or 1280 px.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass, axe with no violations.

---

## Asset plan (showcase note, Phase 2)

Assets the skill creates: none supplied. All visuals (any diagram of zones or lines) are created by the build. Fonts, if not system fonts, are openly licensed and recorded in `assets/LICENSES.md`.
