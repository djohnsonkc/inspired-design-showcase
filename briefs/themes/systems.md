# Design brief: Systems theme

Use the inspired-design skill.

This is one of five themes of the same home page. Each theme is built separately from its own brief. This one is served at `themes/systems/index.html`.

## Who
- Readers or users: software engineers and technical leads deciding whether to install the skill in their agent. They scan first for what it does, how the process runs, installation commands and compatibility.
- Expertise, environment, device, time pressure: expert in software, comfortable with CLIs and agent tooling; on a desktop with a terminal open nearby; want the facts fast.
- What they already know and expect (including wrong expectations you need to overturn): they expect a prompt that makes things look nicer. Overturn that: it is a structured process with modes, design system policies and an ordered quality gate that reports Pass, Needs work or Not verified.
- Accessibility needs beyond WCAG 2.2 AA, if any: fully operable by keyboard; tables readable by screen readers with proper headers.

## What
- Product or feature: the home page of the inspired-design showcase, presenting the inspired-design skill.
- Surfaces in scope: one page, `themes/systems/index.html`.
- * Single most important job, per surface: let an engineer understand how the skill works and install it within a minute.
- * Real content and data: the full text of `content/site-content.md`, supplied with this brief. Present every section, list, table, command and link. Headings may be paraphrased to fit the concept; no claims may be added, dropped or changed.
- Primary tasks and flows: scan the process and the tables (ambition, modes, policies, compatibility); copy an install command for their platform; check compatibility status; go to the examples or the comparison; switch to another theme.
- States that matter: arrival with a section id as the URL fragment; JavaScript off; storage unavailable; mobile at 390 px; reduced motion; copy command success and failure; tables at narrow widths.

## Why
- Problem being solved, and what people do today without this: engineers read the README and still have to piece together how the steps, modes and policies relate.
- Desired user and business outcomes: engineers install the skill with confidence about what it does and on which platforms it has been tested.
- What it must NOT become (and why): a marketing page, because engineers distrust it; or a raw README dump, because the structure of the process should be visible, not just described.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Precise but not cold.
  - Dense but not cramped.
  - Structured but not bureaucratic.
  - Technical but not jargon-heavy.
- The one thing that should make it unmistakably this product: the process and its rules read as a system an engineer could reason about.
- Ambition: Balanced.
- Desired emotional response, per audience: engineers feel the tool is well specified and honest about its limits.
- Visual qualities to embrace or avoid: embrace information density with clear structure; avoid ornament that slows scanning.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; fonts, scripts and images live in `themes/systems/assets/` with a `LICENSES.md`. Follow the theme switcher contract in `themes/README.md`, supplied with this brief, exactly.
- Visual character and density: information-dense.
- What must remain unchanged: the content and the switcher contract.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor can find and copy the install command for their platform within 30 seconds.
- A visitor can tell the compatibility status of their platform without reading prose.
- A visitor can reach the examples index, the comparison and the skill repository in one step each.
- Every section id from `content/site-content.md` is present once, with its full content.
- The theme switcher meets every rule in `themes/README.md`.
- No runtime network requests; no horizontal page scrolling at 390 px or 1280 px; WCAG 2.2 AA.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass including the switcher, axe with no violations.
