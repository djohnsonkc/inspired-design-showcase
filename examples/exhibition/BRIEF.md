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
- * Real content and data: eighteen public-domain maps in `assets/maps/`, with these facts (from `assets/LICENSES.md`; add no facts beyond these):
  - c. 700, Tang dynasty: Dunhuang Star Chart (British Library Or.8210/S.3326), detail, by an unknown Chinese astronomer. The earliest known complete manuscript star atlas; a celestial map from the Dunhuang caves, China.
  - 1136, Song dynasty: Yu ji tu (Map of the Tracks of Yu), maker unknown. A Chinese grid map of China carved in stone; shown as a Library of Congress rubbing.
  - 1154: Tabula Rogeriana by Muhammad al-Idrisi, in Konrad Miller's reconstruction published 1928. A medieval Arabic world map, south-up, with transliterated labels.
  - c. 1200: Tabula Peutingeriana, segment I (Gaul, Rodez to Lyon), a medieval copy of a fourth or fifth century Roman original. A Roman road map (itinerarium), held by the Austrian National Library; one segment of a long strip.
  - c. 1300: Hereford Mappa Mundi, attributed to Richard of Haldingham. The largest surviving medieval T-O world map, with Jerusalem at the centre.
  - c. 1320 to 1350: portolan chart of the Mediterranean and Black Sea, anonymous, probably Genoese (Library of Congress). An early nautical chart with a rhumb-line network.
  - 1375: Catalan Atlas, Europe and Mediterranean panels, attributed to Abraham Cresques. A Majorcan portolan-style mappa mundi (Bibliotheque nationale de France).
  - 1402 (surviving copy late fifteenth century): Kangnido (Honil gangni yeokdae gukdo jido), by Kim Sa-hyeong, Yi Mu and Yi Hoe. A Korean world map showing East Asia, India, Africa and Europe.
  - 1482: Ptolemaic world map, Ulm edition of the Cosmographia, after Claudius Ptolemy; woodcut by Johannes Schnitzer. A hand-coloured woodcut world map with wind heads.
  - 1507: Universalis cosmographia, by Martin Waldseemuller. The first map to use the name America (Library of Congress copy).
  - 1513: Piri Reis map, surviving western fragment, by Piri Reis. An Ottoman portolan world map on gazelle-skin parchment (Topkapi Palace Museum).
  - 1524: Map of Tenochtitlan and the Gulf of Mexico (the Nuremberg map), maker unknown, published in Nuremberg with Cortes's second letter. The earliest European printed plan of the Aztec capital.
  - 1570: Typus Orbis Terrarum, by Abraham Ortelius. A world map in an oval projection from the Theatrum Orbis Terrarum, the first modern atlas.
  - 1661: Planisphaerium Copernicanum (Harmonia Macrocosmica), by Andreas Cellarius. A celestial chart of the Copernican heliocentric system.
  - 1691: Nihon kaizan choriku zu (Map of sea, mountain, tide and land of Japan), by Ishikawa Ryusen. An Edo-period Japanese woodblock map of Japan (UBC Library).
  - 1739: Plan de Paris (the Turgot map), by Louis Bretez, engraved by Claude Lucas, commissioned by Michel-Etienne Turgot. An axonometric bird's-eye city plan of Paris.
  - 1792: Plan of the City of Washington, by Pierre Charles L'Enfant as revised by Andrew Ellicott, engraved by Thackara and Vallance. A survey-based city plan (Library of Congress).
  - c. 1800: Cheonhado (map of all under heaven) with a map of Ming China, by an unknown Korean cartographer. A manuscript cosmographic world map in pen and ink and watercolour (Library of Congress).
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

Supplied assets: reused from the owner's skill-test folder, `round6/assets/exhibition/`, with its `LICENSES.md` (all public domain, from Wikimedia Commons, each license checked on its file page). No new search. The map list above was rewritten from that record: the set has no Mercator or John Snow map, and adds fourteen others.
