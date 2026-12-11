# Design brief: Maximalist theme

Use the inspired-design skill.

One-paragraph brief: The manifesto at full volume. Layered, rich and dense, it shows that complexity done with judgment is a design choice, not a failure of restraint: many things at once, each with a reason, and the content always findable. Showpiece ambition: the signature moment is the centerpiece.

## Who
- Readers or users: Visually literate visitors who enjoy richness, and designers who assume AI can only produce clean, minimal pages. They scan for something they have not seen before, then for whether it holds together.
- Expertise, environment, device, time pressure: Large screens first, phones too.
- What they already know and expect: They expect maximalism to mean clutter. The page should be rich and still navigable.
- Accessibility needs beyond WCAG 2.2 AA, if any: none beyond AA; keyboard, screen reader and reduced-motion users must get the full content.

## What
- Product or feature: the Maximalist theme of the Inspired Design showcase, a site that presents the same manifesto about the inspired-design skill in eight complete designs, each built by the skill from its own brief. This is one of the eight.
- Surfaces in scope: one marketing page, `themes/maximalist/index.html`.
- * Single most important job: Show that a dense, layered design can be built with judgment, while every section stays easy to find and read.
- * Real content and data: `content/manifesto.md`, in full. It is the single source of every word on the page. Every section, fact, list item, table row and command must be present. You may restructure, reorder sections visually and paraphrase headings to fit the concept. Add nothing else: no extra copy, claims, numbers, quotes or testimonials. Fill the this-theme card from this brief (the one-paragraph brief above, the dimensions below) and your own plan, and mark this theme as the current one in the eight-designers section.
- Primary tasks and flows: read the manifesto; move between sections; compose and copy a brief in the try-it section; copy the install command; follow links to the skill and to the other themes; switch themes with the shared switcher.
- States that matter: the composer's empty, partly filled, filled, copied, copy failed and reset states, exactly as the manifesto defines them; first visit and arrival at a section through a `#<id>` link; mobile; reduced motion; keyboard focus.

## Why
- Problem being solved: people judging an AI design skill cannot tell from one example whether it has a house style. The same words, through eight designers, show the range.
- Desired outcomes: the visitor understands the skill's philosophy, trusts the evidence and knows how to install it.
- What it must NOT become: Chaotic, illegible or random; decoration with no relation to the content; inaccessible because of layering. It must not resemble a generic AI product landing page.

## Feel
- Personality as "X but not Y" pairs:
  - Rich but not chaotic
  - Dense but not cluttered
  - Exuberant but not tacky
  - Layered but not illegible
- The one thing that should make it unmistakably this theme: Every layer comes from the manifesto's own material, so the richness is about the content.
- Ambition: Showpiece.
- Where it sits on the dimensions:
  - Visual richness: very high
  - Motion: medium to high
  - Dimensionality: layered depth
  - Expression: very high
  - Information density: high
  - Personality: exuberant
  - Interaction: rich
- Desired emotional response: Delight and sensory overload that resolves into order.
- Visual qualities: derive them from this brief and the content. This brief prescribes no colors, fonts or layouts.

## How
- Mode: Create
- Deliverable: production implementation of one static page.
- Options: one direction (unattended; choose and record the three concepts in the plan).
- Technical constraints:
  - Static HTML, CSS and JavaScript. No build step, no frameworks, no dependencies.
  - No runtime network requests to anything outside the site: no CDNs, web font services, analytics or embeds. Any font, image or other asset is bundled locally in the theme's `assets/` folder, and every file not created for this page is openly licensed and recorded in `assets/LICENSES.md` (source, author, license).
  - Works from 320px to 1920px wide with no horizontal scroll.
  - Each manifesto section uses its fixed id exactly once: `opening`, `this-theme`, `manifesto`, `how-it-works`, `evidence`, `eight-designers`, `try-it`, `install`, `questions`, `footer`.
  - The shared theme switcher in `switcher/`, included unchanged, following `switcher/README.md`. It may be tinted only through its three custom properties.
  - No em dashes anywhere in visible text or in the page source.
  - Reduced motion: a full version with the same layers held still.
  - Text over layers stays legible in every state and at every width.
- What must remain unchanged: the manifesto content and the switcher files.

## Existing design system
- Policy: Creative freedom for the page. The switcher is a fixed shared component: Strict, used as its contract says.

## Inspiration
- None. Derive the direction from this brief and the content only. Do not look at other themes or other sites.

## Acceptance criteria
- Every section of `content/manifesto.md` is present, with every fact, list item, table row and command, and nothing added.
- Each of the ten section ids appears exactly once, and opening the page at `#<id>` lands on that section.
- The brief composer works entirely in the page and shows each of its states as the manifesto defines them.
- The switcher is included unchanged, sits at the bottom-left, works by keyboard and mouse, and is never covered.
- No horizontal overflow at 320px. WCAG 2.2 AA: keyboard, visible focus, contrast, names and labels, reflow, target size. Reduced motion honored.
- No runtime network requests outside the site.
- A visitor can reach any section from the first screen without hunting.
- Verification: rendered screenshots at 320, 768 and 1280 or wider, a keyboard pass, and a reduced-motion pass, reported honestly in the hand-off.
