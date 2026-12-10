# Design brief: Booking

Use the inspired-design skill.

## Who
- Readers or users: riders booking a repair at Halfwheel Bike Repair (a fictional one-mechanic shop). First-time customers look first for what a repair costs and when they can drop off; regulars want to book quickly.
- Expertise, environment, device, time pressure: everyday riders, not mechanics; usually on a phone, often with a broken bike; want it done in a minute or two.
- What they already know and expect (including wrong expectations you need to overturn): they expect to have to call, or to face a long form. Many do not know which service they need.
- Accessibility needs beyond WCAG 2.2 AA, if any: large touch targets; clear error messages; works with screen readers end to end.

## What
- Product or feature: online booking for drop-off repairs.
- Surfaces in scope: one booking flow (a clickable prototype; no real payments or emails are sent).
- * Single most important job, per surface: let a rider book a drop-off slot for the right service without calling.
- * Real content and data:
  - Shop: Halfwheel Bike Repair, 412 Linden Street. Open Tuesday to Saturday, 8:00 to 18:00. Drop-off only; we call when it is ready.
  - Services (price, usual turnaround):
    - Flat tire repair: $15, same day.
    - Brake adjustment: $25, same day.
    - Basic tune-up (gears, brakes, tire pressure, safety check): $75, 1 day.
    - Drivetrain clean (chain, cassette, chainrings): $60, 1 day.
    - Full overhaul (everything stripped, cleaned and rebuilt): $225, 3 days.
    - E-bike diagnostic: $50, 1 day. Bring your charger.
    - Not sure: "Describe the problem and we will check it at drop-off. Inspection is free."
  - Drop-off slots: every 30 minutes from 8:00 to 11:00, Tuesday to Saturday; up to 3 bikes per slot. Show the next 10 open days; some slots full.
  - Details asked: name, phone, email (optional), bike type (road, mountain, hybrid, e-bike, kids, other), a note.
  - Error text: "Enter a phone number so we can call you when it is ready." "That slot just filled. Pick another time." "Pick a service, or choose Not sure."
  - Confirmation: "You are booked. Drop off on [day] at [time]. We will call [phone] when it is ready. Reference HW-[four digits]."
- Primary tasks and flows: choose a service (or Not sure); choose a day and slot; enter details; review; confirm; change or cancel a choice before confirming.
- States that matter: no slots on a day; slot filled during booking; validation errors; success; mobile at 390 px; going back without losing entries.

## Why
- Problem being solved, and what people do today without this: customers call during work hours, the mechanic stops work to answer, and bookings are lost.
- Desired user and business outcomes: more bookings without calls; customers arrive with the right expectations about cost and time.
- What it must NOT become (and why): a generic booking widget, or a long form, because it should feel like this shop and be fast.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Friendly but not cute.
  - Practical but not bare.
  - Honest but not blunt.
- The one thing that should make it unmistakably this product: it feels like talking to the mechanic who will fix your bike.
- Ambition: Balanced.
- Desired emotional response, per audience: relief and confidence.

## How (optional)
- Mode: Create
- Deliverable: clickable prototype
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; all assets in `assets/` with a `LICENSES.md`.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor can book a drop-off in under two minutes on a phone.
- A visitor who does not know what is wrong can still book.
- Every error is announced to screen readers and says how to fix it.
- Prices and turnaround are visible before booking.
- WCAG 2.2 AA; no horizontal scrolling at 390 px or 1280 px.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass through the whole flow, axe with no violations.

---

## Asset plan (showcase note, Phase 2)

Assets the skill creates: all visuals. No supplied images.

This brief is also used for the comparison in `comparisons/booking/`.
