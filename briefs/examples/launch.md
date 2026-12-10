# Design brief: Launch

Use the inspired-design skill.

## Who
- Readers or users: people who care about sound and are considering premium wireless headphones. They look first for how the product looks and feels, then for battery life, noise cancelling, comfort and price.
- Expertise, environment, device, time pressure: enthusiasts and general buyers; mostly on phones from a social or ad link; short attention at first, then careful comparison.
- What they already know and expect (including wrong expectations you need to overturn): they have seen many identical headphone launch pages and expect exaggerated claims.
- Accessibility needs beyond WCAG 2.2 AA, if any: all product information available without motion; images described.

## What
- Product or feature: the launch of the Tessel Arc, on-ear wireless headphones from Tessel Audio (a fictional brand).
- Surfaces in scope: one launch page.
- * Single most important job, per surface: make visitors want the Tessel Arc and pre-order it.
- * Real content and data (fictional product, stated on the page as a design example):
  - Name: Tessel Arc. Tagline: "Hear the room disappear."
  - Price: $349. Pre-order now, shipping March 2027.
  - Finish: Chalk (matte white), the finish shown in every supplied photo.
  - Battery: up to 38 hours with noise cancelling on; 10 minutes of charging gives 5 hours.
  - Noise cancelling: adaptive, with a transparency mode.
  - Drivers: 40 mm. Weight: 254 g. Connection: Bluetooth 5.3, USB-C audio, 3.5 mm cable included.
  - Comfort: memory foam ear cushions, replaceable.
  - In the box: headphones, case, USB-C cable, 3.5 mm cable.
  - Supplied media in `assets/photos/`, described in `assets/LICENSES.md`: ten photos of the product from one studio series (front, three-quarter, side profile, overhead, ear cushion detail, folded in its carry case, around a row of books, and three photos of people wearing or holding it), and one 20-second abstract sound-wave mood clip with no audio (`mood-sound-waves.mp4`), which is not the product.
- Primary tasks and flows: discover the product; see it from every angle; read specifications; start a pre-order (the page shows the action; checkout itself is out of scope).
- States that matter: first load and entrance; reduced motion; slow network or images not yet loaded; mobile at 390 px; video unavailable or paused.

## Why
- Problem being solved, and what people do today without this: launch pages look alike and blur together.
- Desired user and business outcomes: visitors remember the product and pre-order.
- What it must NOT become (and why): a copy of familiar headphone launch pages, or a page of unfounded superlatives, because it should be distinct and honest.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Luxurious but not cold.
  - Bold but not loud.
  - Tactile but not cluttered.
  - Confident but not boastful.
- The one thing that should make it unmistakably this product: the feeling of silence arriving.
- Ambition: Showpiece.
- Desired emotional response, per audience: desire and trust.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; all assets in `assets/` with a `LICENSES.md`. Performance suitable for a mid-range phone.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor knows the product, price and the pre-order action from the first screen or the first scroll.
- All specifications are findable in one place.
- With reduced motion, nothing is lost.
- Every image has a meaningful text alternative or is marked decorative.
- WCAG 2.2 AA; no horizontal scrolling at 390 px or 1280 px.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass, axe with no violations.

---

## Asset plan (showcase note, Phase 2)

Supplied assets: reused from the owner's skill-test folder, `round6/assets/launch/`, with its `LICENSES.md` (Pexels License; no attribution required). No new search. The photos show one white pair with compact, on-ear cushions, so this brief describes an on-ear product in one finish. No real brand is visible in any photo, per the asset record.
