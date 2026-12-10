# Design brief: Editorial

Use the inspired-design skill.

## Who
- Readers or users: readers of Commonplace Editions (a fictional publisher of public-domain essays online). They want first to start reading, then to know how long the essay is and where they are in it.
- Expertise, environment, device, time pressure: general readers; on a phone in the evening or a laptop on a weekend; unhurried, often reading in more than one sitting.
- What they already know and expect (including wrong expectations you need to overturn): they expect a web article cluttered with ads, pop-ups and sidebars. Overturn that.
- Accessibility needs beyond WCAG 2.2 AA, if any: comfortable reading at 200 percent zoom; controls for text size; respects system light and dark preferences.

## What
- Product or feature: a reading page for "Walking" by Henry David Thoreau (1862).
- Surfaces in scope: one reading page.
- * Single most important job, per surface: let a reader read the whole essay comfortably and return to their place.
- * Real content and data: the full public-domain text of "Walking", supplied in `assets/walking.txt`, with its original paragraphing. Title: "Walking". Author: Henry David Thoreau. First published in The Atlantic Monthly, June 1862. Publisher line: "Commonplace Editions. Public-domain essays, read slowly."
- Primary tasks and flows: start reading; see reading time and progress; leave and return to the same place; adjust text size; move between parts of the essay.
- States that matter: first visit vs return (resume where they left off); storage unavailable; reduced motion; mobile at 390 px; print.

## Why
- Problem being solved, and what people do today without this: long public-domain texts online are presented as plain dumps or buried in cluttered pages.
- Desired user and business outcomes: readers finish the essay and come back.
- What it must NOT become (and why): a news article template, a blog, or a page that interrupts reading, because the essay deserves attention.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Literary but not antique.
  - Calm but not dull.
  - Spacious but not empty.
- The one thing that should make it unmistakably this product: reading the essay feels like a walk, unhurried and attentive.
- Ambition: Quiet.
- Desired emotional response, per audience: readers settle in and lose track of time.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; all assets in `assets/` with a `LICENSES.md`.
- Visual character and density, per surface: long-form reading.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor can begin reading within one screen.
- A returning reader is offered their previous place.
- The full text is present, faithful to the source, and readable without JavaScript.
- WCAG 2.2 AA; no horizontal scrolling at 390 px or 1280 px.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass, axe with no violations.

---

## Asset plan (showcase note, Phase 2)

Supplied asset, fetched before the build:
- The text of "Walking" by Henry David Thoreau, from Project Gutenberg (ebook 1022). Public domain in the United States. Strip the Project Gutenberg header, footer and license text, and do not use the Project Gutenberg name in the page, per its terms for redistributed public-domain text. Record the source URL, retrieval date and status in `assets/LICENSES.md`.

Assets the skill creates: any ornament or imagery.
