# Design brief: Launch theme

Use the inspired-design skill.

This is one of five themes of the same home page. Each theme is built separately from its own brief. This one is served at `themes/launch/index.html`.

## Who
- Readers or users: anyone meeting the skill for the first time, often from a shared link. They need first to grasp what this is and why it matters, then whether to keep going.
- Expertise, environment, device, time pressure: any level; frequently on a phone; attention is short and must be earned.
- What they already know and expect (including wrong expectations you need to overturn): little or nothing. They may assume "AI design" means generic templates. Overturn that within the first moments.
- Accessibility needs beyond WCAG 2.2 AA, if any: the storytelling must be fully available with reduced motion and with a screen reader; no content only in motion.

## What
- Product or feature: the home page of the inspired-design showcase, presenting the inspired-design skill.
- Surfaces in scope: one page, `themes/launch/index.html`.
- * Single most important job, per surface: give a first-time visitor a memorable understanding of what the skill is, then lead them to the examples.
- * Real content and data: the full text of `content/site-content.md`, supplied with this brief. Present every section, list, table, command and link. Headings may be paraphrased to fit the concept; no claims may be added, dropped or changed. The story may sequence and pace the content, but the reference sections (installation, compatibility, credits) must stay complete and easy to use.
- Primary tasks and flows: experience the introduction; follow the story through philosophy, process and ambition; reach the examples, the comparison and installation; switch to another theme.
- States that matter: first load and entrance; arrival with a section id as the URL fragment (skip straight to that section, ready to read); reduced motion; JavaScript off; storage unavailable; mobile at 390 px; slow devices; copy command success and failure.

## Why
- Problem being solved, and what people do today without this: a README cannot create a first impression.
- Desired user and business outcomes: visitors remember the skill and explore the examples.
- What it must NOT become (and why): spectacle that hides the content or delays reading, because the skill puts foundation before polish; a generic product launch template, because that is exactly the default the skill rejects.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Cinematic but not bombastic.
  - Dramatic but not noisy.
  - Paced but not slow.
  - Bold but not empty.
- The one thing that should make it unmistakably this product: the idea "grounded in UX, elevated by design intelligence" is felt, not only read.
- Ambition: Showpiece.
- Desired emotional response, per audience: first-time visitors feel a sense of arrival and curiosity, then clarity.
- Visual qualities to embrace or avoid: embrace storytelling through sequence and scale; avoid effects that exist only to impress.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; fonts, scripts, libraries and images live in `themes/launch/assets/` with a `LICENSES.md`. Any imagery is created for this page or openly licensed and recorded. Performance suitable for a mid-range phone. Follow the theme switcher contract in `themes/README.md`, supplied with this brief, exactly.
- Visual character and density: paced storytelling, low density early, complete reference later.
- What must remain unchanged: the content and the switcher contract.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor can say what the skill is within ten seconds of arriving.
- With reduced motion, every part of the story is readable and nothing is lost.
- A visitor can reach the examples index, the comparison and the skill repository in one step each.
- Every section id from `content/site-content.md` is present once, with its full content.
- The theme switcher meets every rule in `themes/README.md`, including during and after the entrance.
- No runtime network requests; no horizontal scrolling at 390 px or 1280 px; WCAG 2.2 AA.
- Verification expectations: rendered screenshots at 390 px and 1280 px, with and without reduced motion; keyboard pass including the switcher; axe with no violations.
