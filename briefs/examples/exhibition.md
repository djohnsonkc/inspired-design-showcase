# Design brief: Exhibition

Use the inspired-design skill.

## Who
- Readers or users: visitors to the online exhibitions of Meridian Hall (a fictional museum of geography). They look first for the maps themselves, then for the stories behind them.
- Expertise, environment, device, time pressure: general public, students and teachers; laptop or tablet, sometimes phone; leisurely, exploring.
- What they already know and expect (including wrong expectations you need to overturn): they expect a gallery of thumbnails with captions. They may assume old maps were simply less accurate versions of today's; the exhibition shows that each map answered the questions of its time.
- Accessibility needs beyond WCAG 2.2 AA, if any: every map has a description of what it shows; zoom and pan work by keyboard; text remains available without the visuals.

## What
- Product or feature: an online exhibition, "Drawing the World: how maps changed what we could see".
- Surfaces in scope: one exhibition page.
- * Single most important job, per surface: let visitors explore historic maps up close and understand how each changed what people could see.
- * Real content and data (the maps, in `assets/maps/`, with these facts):
  - Ptolemy's world map, printed at Ulm in 1482, from the Geography written in the second century. Coordinates of latitude and longitude, revived in Renaissance Europe.
  - The Catalan Atlas, attributed to Abraham Cresques, Majorca, 1375. A portolan-style world map rich with figures, trade routes and rulers.
  - The Waldseemuller map, 1507. The first known map to use the name "America" for the lands to the west.
  - Mercator's world map, 1569. A projection on which lines of constant compass bearing are straight, made for navigation, at the cost of enlarging lands near the poles.
  - Ortelius's Typus Orbis Terrarum, from the Theatrum Orbis Terrarum, 1570, often called the first modern atlas.
  - John Snow's map of cholera deaths in Soho, London, 1854. Plotting cases around the Broad Street pump helped show the disease spread through water.
  - Exhibition introduction (write in the exhibition's voice, under 120 words, adding no facts beyond those above).
- Primary tasks and flows: move through the exhibition; examine a map up close (zoom and pan); read the story of each map; jump to any map.
- States that matter: images loading; large images on slow connections; zoomed in and out; reduced motion; mobile at 390 px with touch; first visit vs jump in from a link to one map.

## Why
- Problem being solved, and what people do today without this: museum collections online are often flat image grids without context.
- Desired user and business outcomes: visitors spend time with each map and leave understanding how mapmaking changed.
- What it must NOT become (and why): a slideshow or a stock "parchment" theme, because the cliche would hide the maps' own character.

## Feel (optional)
- Personality as "X but not Y" pairs:
  - Scholarly but not stuffy.
  - Immersive but not disorienting.
  - Curious but not trivial.
  - Rich but not ornate.
- The one thing that should make it unmistakably this product: getting close to the maps, close enough to see the hand that drew them.
- Ambition: Showpiece.
- Desired emotional response, per audience: wonder, then insight.

## How (optional)
- Mode: Create
- Deliverable: production implementation
- Options: one direction
- Technical constraints: plain HTML, CSS and JavaScript with no build step, served by GitHub Pages. No network requests at runtime; all assets in `assets/` with a `LICENSES.md`. Images sized for the web (a full-resolution file per map is not required).

## Existing design system (optional; filling this in sets the policy)
- Policy: Creative freedom

## Acceptance criteria (optional, strongly recommended)
- A visitor can zoom into any map and pan it by mouse, touch and keyboard.
- Each map has its title, date, maker and story, and a text description.
- A visitor can link directly to any map.
- With reduced motion, nothing is lost.
- WCAG 2.2 AA; no horizontal page scrolling at 390 px or 1280 px.
- Verification expectations: rendered screenshots at 390 px and 1280 px, keyboard pass, axe with no violations.

---

## Asset plan (showcase note, Phase 2)

Supplied assets, fetched before the build: one public-domain scan of each map above, preferring the Library of Congress Geography and Map Division where it holds the item (for example the 1507 Waldseemuller map and the 1570 Ortelius), and Wikimedia Commons files marked public domain (PD-Art or PD-old) otherwise. Avoid sources whose images carry NC licenses. Record each file's source URL, holding institution, date and public-domain status in `assets/LICENSES.md`. Before the build, check the facts in this brief against the sources and correct the brief if any are wrong.
