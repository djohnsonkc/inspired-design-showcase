# Design brief: Cinematic theme

Use the inspired-design skill.

One-paragraph brief: The front door of the showcase. The manifesto unfolds as a scroll-driven story: each section arrives as a scene, so a visitor understands what the skill believes and how it works by the time they reach the install command. It is explicitly cinematic, at Showpiece ambition. Because this is the first page most people see, content and controls are usable immediately, the first screen is fast, and a full reduced-motion version tells the same story without movement.

## Who
- Readers or users: First-time visitors arriving from a link (a repository, a post, a colleague). Developers and designers deciding within a minute whether this skill is worth trying. They scan first for what it is and whether it is any good, then for how to install it.
- Expertise, environment, device, time pressure: Any device. Many arrive on a phone from a social link; others on a laptop. Short attention at first, longer once the story has them.
- What they already know and expect: They expect another AI landing page with a gradient hero and three feature cards. The page should overturn that within the first screen.
- Accessibility needs beyond WCAG 2.2 AA, if any: none beyond AA; keyboard, screen reader and reduced-motion users must get the full content.

## What
- Product or feature: the Cinematic theme of the Inspired Design showcase, a site that presents the same manifesto about the inspired-design skill in eight complete designs, each built by the skill from its own brief. This is one of the eight.
- Surfaces in scope: one marketing page, the site root: `index.html`, with its own assets in `themes/cinematic/assets/`.
- * Single most important job: Make a first-time visitor understand, within the first screen, that this is a design skill with no house style, and carry them through the story to the install command.
- * Real content and data: `content/manifesto.md`, in full. It is the single source of every word on the page. Every section, fact, list item, table row and command must be present. You may restructure, reorder sections visually and paraphrase headings to fit the concept. Add nothing else: no extra copy, claims, numbers, quotes or testimonials. Fill the this-theme card from this brief (the one-paragraph brief above, the dimensions below) and your own plan, and mark this theme as the current one in the eight-designers section.
- Primary tasks and flows: read the manifesto; move between sections; compose and copy a brief in the try-it section; copy the install command; follow links to the skill and to the other themes; switch themes with the shared switcher.
- States that matter: the composer's empty, partly filled, filled, copied, copy failed and reset states, exactly as the manifesto defines them; first visit and arrival at a section through a `#<id>` link; mobile; reduced motion; keyboard focus.

## Why
- Problem being solved: people judging an AI design skill cannot tell from one example whether it has a house style. The same words, through eight designers, show the range.
- Desired outcomes: the visitor understands the skill's philosophy, trusts the evidence and knows how to install it.
- What it must NOT become: A slow, heavy intro that blocks reading; a scroll-jacked page that takes control away from the visitor; a generic product launch page. It must not resemble a generic AI product landing page.

## Feel
- Personality as "X but not Y" pairs:
  - Cinematic but not slow
  - Dramatic but not theatrical
  - Confident but not boastful
  - Immersive but not disorienting
- The one thing that should make it unmistakably this theme: The words themselves are the cast: the story is told through the manifesto's own content, staged scene by scene.
- Ambition: Showpiece.
- Where it sits on the dimensions:
  - Visual richness: high
  - Motion: high: scroll-driven, choreographed
  - Dimensionality: layered depth welcome
  - Expression: high
  - Information density: low per scene
  - Personality: confident, dramatic
  - Interaction: scroll-led, plus the composer
- Desired emotional response: Curiosity on the first screen, conviction by the evidence, intent to try it by the install section.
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
  - This brief explicitly asks for a cinematic experience: commit to at least one choreographed scroll-driven sequence. A still answer does not meet this brief.
  - Content and controls never wait on motion. Text is readable and links and controls work from first paint.
  - The largest content on the first screen renders fast: no blocking loaders, no large media above the fold that delays it, no layout shift.
  - Never hijack scrolling: the visitor's scroll moves the page at its normal speed and direction.
  - Reduced motion: a full static version that tells the same story in the same order, with nothing hidden.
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
- A first-time visitor on a phone can read the title, the tagline and "Same words. Different designer." on the first screen without waiting for any animation.
- With reduced motion on, every section is readable in order with no movement.
- Verification: rendered screenshots at 320, 768 and 1280 or wider, a keyboard pass, and a reduced-motion pass, reported honestly in the hand-off.
