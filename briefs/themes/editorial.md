# Design brief: Editorial theme

Use the inspired-design skill.

This is one of five themes of the same home page. Each theme is built separately from its own brief. This one is the default, served at the site root (`index.html`).

## Who
- Readers or users: design leads and design managers deciding whether an AI design methodology is credible enough to put in front of their team. They scan first for the philosophy and how quality is judged, then for how it works.
- Expertise, environment, device, time pressure: expert in design; reading on a laptop or large screen, sometimes on a phone after a link is shared; unhurried, but quick to dismiss anything that looks like a template.
- What they already know and expect (including wrong expectations you need to overturn): they expect AI design output to look generic and expect an "AI design skill" to be a style pack. Overturn that: this is a methodology with no house style, and it reports honestly what it verified.
- Accessibility needs beyond WCAG 2.2 AA, if any: comfortable long-form reading; generous text size and line length control; works with browser zoom to 200 percent.

## What
- Product or feature: the home page of the inspired-design showcase, presenting the inspired-design skill.
- Surfaces in scope: one page, `index.html` at the site root.
- * Single most important job, per surface: let a design lead read the philosophy and process and decide to look at the examples.
- * Real content and data: the full text of `content/site-content.md`, supplied with this brief. Present every section, list, table, command and link. Headings may be paraphrased to fit the concept; no claims may be added, dropped or changed.
- Primary tasks and flows: read the introduction and philosophy; understand the process, ambition levels, modes and policies; go to the examples or the comparison; copy an install command; switch to another theme.
- States that matter: first visit vs return (a remembered theme redirects, per the contract); arrival with a section id as the URL fragment; JavaScript off; storage unavailable; mobile at 390 px; reduced motion; copy command success and failure.

## Why
- Problem being solved, and what people do today without this: the skill's README explains the methodology in text; this page shows that the methodology can produce a considered, distinct presentation of the same words.
- Desired user and business outcomes: design leads trust the method enough to open the examples and try the skill.
- What it must NOT become (and why): a marketing landing page with feature cards and hype, because it would contradict the claim of judgment over taste; and a plain documentation page, because it would not show design intelligence.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Literate but not academic.
  - Quiet but not timid.
  - Considered but not precious.
  - Authoritative but not self-important.
- The one thing that should make it unmistakably this product: the line "Teach design judgment, not design taste" is given the weight it deserves.
- Ambition: Quiet.
- Desired emotional response, per audience: design leads feel they are reading something written by people who care about craft, and want to see more.
- Visual qualities to embrace or avoid: embrace typographic hierarchy and rhythm that make long reading pleasant; avoid decoration that does not carry meaning.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; fonts, scripts and images live in `themes/editorial/assets/` with a `LICENSES.md`. Follow the theme switcher contract in `themes/README.md`, supplied with this brief, exactly.
- Visual character and density: unhurried reading density.
- What must remain unchanged: the content and the switcher contract.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor can read the introduction and the philosophy without scrolling past anything unrelated.
- A visitor can reach the examples index, the comparison and the skill repository in one step each.
- Every section id from `content/site-content.md` is present once, with its full content.
- The theme switcher meets every rule in `themes/README.md`.
- Install commands are copyable and reproduced exactly.
- No runtime network requests; no horizontal scrolling at 390 px or 1280 px; WCAG 2.2 AA.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass including the switcher, axe with no violations.
