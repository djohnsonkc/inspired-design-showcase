# Design brief: Studio theme

Use the inspired-design skill.

This is one of five themes of the same home page. Each theme is built separately from its own brief. This one is served at `themes/studio/index.html`.

## Who
- Readers or users: founders and product teams (product managers, designers and engineers together) who build products with AI help and want the interfaces to be better. They scan first for what the skill would change about their work, then for how to start.
- Expertise, environment, device, time pressure: mixed expertise; often reading on a phone or laptop between meetings; moderate time pressure.
- What they already know and expect (including wrong expectations you need to overturn): they expect AI-built interfaces to look alike, and some expect a skill to replace a designer. Overturn the first: no house style, decisions trace to the brief. Do not claim the second.
- Accessibility needs beyond WCAG 2.2 AA, if any: none beyond AA.

## What
- Product or feature: the home page of the inspired-design showcase, presenting the inspired-design skill.
- Surfaces in scope: one page, `themes/studio/index.html`.
- * Single most important job, per surface: persuade a product team to try the skill on their next brief.
- * Real content and data: the full text of `content/site-content.md`, supplied with this brief. Present every section, list, table, command and link. Headings may be paraphrased to fit the concept; no claims may be added, dropped or changed. No testimonials, logos, metrics or customer names.
- Primary tasks and flows: understand the value; see the examples; learn how to write a brief and install; switch to another theme.
- States that matter: arrival with a section id as the URL fragment; JavaScript off; storage unavailable; mobile at 390 px; reduced motion; copy command success and failure.

## Why
- Problem being solved, and what people do today without this: teams accept generic AI output or spend time correcting it by hand.
- Desired user and business outcomes: teams open the examples and install the skill.
- What it must NOT become (and why): a hype-driven startup landing page with invented proof, because the skill's own rules forbid invented claims; or a dry reference page, because this audience needs to feel the difference.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Warm but not cute.
  - Confident but not salesy.
  - Persuasive but not hyped.
  - Approachable but not generic.
- The one thing that should make it unmistakably this product: the promise "good design should be more than functional" feels earned by the page itself.
- Ambition: Balanced.
- Desired emotional response, per audience: founders feel their product could look and work better without losing its own character.
- Visual qualities to embrace or avoid: embrace warmth and a human voice in the presentation; avoid stock persuasion patterns that would suit any product.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; fonts, scripts and images live in `themes/studio/assets/` with a `LICENSES.md`. Supplied licensed imagery is in `themes/studio/assets/`, recorded in its `LICENSES.md`; use it where it serves the page, and any other imagery is created for this page. Follow the theme switcher contract in `themes/README.md`, supplied with this brief, exactly.
- Visual character and density: comfortable, persuasive pacing.
- What must remain unchanged: the content and the switcher contract.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor understands what the skill is and why it matters from the first screen.
- A visitor can reach the examples index, the comparison and the skill repository in one step each.
- Every section id from `content/site-content.md` is present once, with its full content, and nothing is added.
- The theme switcher meets every rule in `themes/README.md`.
- No runtime network requests; no horizontal scrolling at 390 px or 1280 px; WCAG 2.2 AA.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass including the switcher, axe with no violations.
