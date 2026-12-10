# Design brief: Platform

Use the inspired-design skill.

## Who
- Readers or users: data engineers and data leaders evaluating Tidewell (a fictional data platform). Engineers look first for how the parts connect and where their existing tools fit; leaders look for how governance works across the whole.
- Expertise, environment, device, time pressure: technical; laptop; comparing several platforms, so a few minutes per site.
- What they already know and expect (including wrong expectations you need to overturn): they expect abstract diagrams and buzzwords. Many assume a platform means replacing every tool they have.
- Accessibility needs beyond WCAG 2.2 AA, if any: the visual explanation is fully available as text and operable by keyboard.

## What
- Product or feature: the homepage of Tidewell.
- Surfaces in scope: one marketing homepage.
- * Single most important job, per surface: show how Tidewell's parts connect so an engineer can see where their work fits, then book a demo.
- * Real content and data (fictional product, stated on the page as a design example):
  - Headline: "Every part of your data, connected." Subhead: "Tidewell moves data from where it starts to where it is used, and keeps track of it all the way."
  - The six parts and how they connect:
    - Ingest: brings data in from databases, files, event streams and SaaS apps. Feeds Store.
    - Store: keeps raw and modeled data in open table formats. Feeds Transform and Serve.
    - Transform: turns raw data into tested, versioned models using SQL or Python. Reads from and writes to Store.
    - Catalog: records every dataset, its owner, its schema and its lineage. Reads from Ingest, Store and Transform.
    - Govern: applies access policies, masking and retention, using what Catalog knows. Applies to Store and Serve.
    - Serve: delivers data to dashboards, notebooks, applications and machine learning features through SQL and APIs.
  - Works with tools you already use: open table formats, standard SQL, Python and existing orchestration. (No third-party product names.)
  - Primary action: "Book a demo". Secondary: "Read the docs".
- Primary tasks and flows: understand the flow of data through the parts; explore one part and see its connections; book a demo.
- States that matter: no part selected vs one selected; reduced motion; keyboard exploration; mobile at 390 px; JavaScript off (text explanation remains).

## Why
- Problem being solved, and what people do today without this: platform homepages explain architecture with vague diagrams, so engineers cannot tell how things actually connect.
- Desired user and business outcomes: engineers understand the architecture in a minute and book a demo.
- What it must NOT become (and why): a generic SaaS homepage with a hero, three feature cards and logos, because it would explain nothing.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Clear but not simplistic.
  - Technical but not intimidating.
  - Alive but not busy.
  - Credible but not corporate.
- The one thing that should make it unmistakably this product: you can watch data move through the parts and see why each connection exists.
- Ambition: Showpiece.
- Desired emotional response, per audience: engineers feel understood; leaders feel reassured.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; all assets and any libraries in `assets/` with a `LICENSES.md`.

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A first-time visitor can name the six parts and how data flows between them after one minute.
- Selecting a part shows its connections, by pointer, touch and keyboard.
- The same explanation is available as text.
- With reduced motion, nothing is lost.
- WCAG 2.2 AA; no horizontal scrolling at 390 px or 1280 px.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass, axe with no violations.

---

## Asset plan (showcase note, Phase 2)

Assets the skill creates: all visuals, including the interactive diagram. No supplied images.
