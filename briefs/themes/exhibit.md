# Design brief: Exhibit theme

Use the inspired-design skill.

This is one of five themes of the same home page. Each theme is built separately from its own brief. This one is served at `themes/exhibit/index.html`.

## Who
- Readers or users: curious visitors (students, makers, designers and developers exploring AI tools) who learn by trying things. They look first for something to interact with, then for the idea behind it.
- Expertise, environment, device, time pressure: any level; laptop or phone; relaxed, willing to explore.
- What they already know and expect (including wrong expectations you need to overturn): they may think design quality is a matter of taste. Overturn that: the skill teaches judgment, and its ideas (ambition levels, modes, design system policies, the ordered quality gate) can be explored.
- Accessibility needs beyond WCAG 2.2 AA, if any: every interaction works by keyboard and screen reader, and every idea shown through interaction is also available as plain text.

## What
- Product or feature: the home page of the inspired-design showcase, presenting the inspired-design skill.
- Surfaces in scope: one page, `themes/exhibit/index.html`.
- * Single most important job, per surface: let a curious visitor explore how the skill thinks by interacting with its ideas, then lead them to the examples.
- * Real content and data: the full text of `content/site-content.md`, supplied with this brief. Present every section, list, table, command and link. Headings may be paraphrased to fit the concept; no claims may be added, dropped or changed. Interactions may illustrate only what the content says; they must not invent behavior, results or claims about the skill.
- Primary tasks and flows: explore the sections in any order; interact with the ideas; reach the examples, the comparison and installation; switch to another theme.
- States that matter: first visit (how to begin is obvious); arrival with a section id as the URL fragment (that part of the exhibit opens and is in view); interacted vs not yet interacted; reduced motion; JavaScript off (content still readable); storage unavailable; mobile at 390 px with touch; copy command success and failure.

## Why
- Problem being solved, and what people do today without this: abstract methodology is hard to grasp from text alone.
- Desired user and business outcomes: visitors understand the ideas by playing with them, and go on to the examples.
- What it must NOT become (and why): a toy that hides the content, or a maze, because exploration must stay oriented; interactions added for novelty, because each must teach something from the content.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Playful but not childish.
  - Exploratory but not disorienting.
  - Interactive but not gimmicky.
  - Surprising but not confusing.
- The one thing that should make it unmistakably this product: visitors learn the skill's ideas through their own hands.
- Ambition: Showpiece.
- Desired emotional response, per audience: curious visitors feel delight, then understanding.
- Visual qualities to embrace or avoid: embrace discovery and responsive feedback; avoid interactions with no meaning behind them.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; fonts, scripts, libraries and images live in `themes/exhibit/assets/` with a `LICENSES.md`. Any imagery is created for this page or openly licensed and recorded. Follow the theme switcher contract in `themes/README.md`, supplied with this brief, exactly.
- Visual character and density: exploratory, with clear orientation at every point.
- What must remain unchanged: the content and the switcher contract.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor knows how to begin exploring within five seconds.
- A visitor always knows where they are and how to reach any other section.
- Every interaction is operable by keyboard and announced to screen readers; its meaning is also available as text.
- A visitor can reach the examples index, the comparison and the skill repository in one step each.
- Every section id from `content/site-content.md` is present once, with its full content.
- The theme switcher meets every rule in `themes/README.md`.
- No runtime network requests; no horizontal scrolling at 390 px or 1280 px; WCAG 2.2 AA.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass through every interaction and the switcher, axe with no violations.
