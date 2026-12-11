# Design brief: Editorial theme

Use the inspired-design skill.

One-paragraph brief: The manifesto as a short book. Quiet, still and literate, it rewards reading from start to finish: long-form typography, careful rhythm and nothing that moves without being asked. Quiet ambition: the finish lives in typography, states and detail, and the signature moment may be still.

## Who
- Readers or users: Readers who want to understand the thinking before they try the tool: designers, writers and team leads. They read rather than scan.
- Expertise, environment, device, time pressure: Laptops, tablets and phones, often in a calm moment with time to read.
- What they already know and expect: They expect AI tools to be sold with hype. The page should feel considered instead.
- Accessibility needs beyond WCAG 2.2 AA, if any: none beyond AA; keyboard, screen reader and reduced-motion users must get the full content.

## What
- Product or feature: the Editorial theme of the Inspired Design showcase, a site that presents the same manifesto about the inspired-design skill in eight complete designs, each built by the skill from its own brief. This is one of the eight.
- Surfaces in scope: one marketing page, `themes/editorial/index.html`.
- * Single most important job: Let a reader read the whole manifesto comfortably from start to finish, and come away understanding the skill's philosophy.
- * Real content and data: `content/manifesto.md`, in full. It is the single source of every word on the page. Every section, fact, list item, table row and command must be present. You may restructure, reorder sections visually and paraphrase headings to fit the concept. Add nothing else: no extra copy, claims, numbers, quotes or testimonials. Fill the this-theme card from this brief (the one-paragraph brief above, the dimensions below) and your own plan, and mark this theme as the current one in the eight-designers section.
- Primary tasks and flows: read the manifesto; move between sections; compose and copy a brief in the try-it section; copy the install command; follow links to the skill and to the other themes; switch themes with the shared switcher.
- States that matter: the composer's empty, partly filled, filled, copied, copy failed and reset states, exactly as the manifesto defines them; first visit and arrival at a section through a `#<id>` link; mobile; reduced motion; keyboard focus.

## Why
- Problem being solved: people judging an AI design skill cannot tell from one example whether it has a house style. The same words, through eight designers, show the range.
- Desired outcomes: the visitor understands the skill's philosophy, trusts the evidence and knows how to install it.
- What it must NOT become: Busy, salesy or animated; a blog template; precious to the point of hard to use. It must not resemble a generic AI product landing page.

## Feel
- Personality as "X but not Y" pairs:
  - Literate but not stuffy
  - Still but not lifeless
  - Calm but not sleepy
  - Considered but not precious
- The one thing that should make it unmistakably this theme: It reads like a well-made book, not a website about a product.
- Ambition: Quiet.
- Where it sits on the dimensions:
  - Visual richness: low
  - Motion: still
  - Dimensionality: flat
  - Expression: medium, through typography
  - Information density: medium, for reading
  - Personality: quiet, literate
  - Interaction: minimal
- Desired emotional response: Calm attention, and the sense that the ideas were taken seriously.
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
  - Nothing moves unless the reader causes it.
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
- Body text is comfortable to read at every width, with line lengths suited to sustained reading.
- Verification: rendered screenshots at 320, 768 and 1280 or wider, a keyboard pass, and a reduced-motion pass, reported honestly in the hand-off.
