# Hand-off: Halfwheel booking prototype

A clickable four-step booking flow for drop-off repairs: service, drop-off time, details, check and book, then a confirmation. Plain HTML, CSS and JS, no build step, no network requests. Files: `index.html`, `assets/styles.css`, `assets/app.js`, `assets/fonts/` (4 woff2 files, 88 KB), `assets/favicon.svg`, `assets/LICENSES.md`.

## Decisions traced to the brief
- **The repair tag is the organizing idea.** "Feels like talking to the mechanic who will fix your bike" led to the paper tag the mechanic fills in when you hand over a bike. It is the running summary (beside the questions at 1280), the review screen (with a Change button on each line), and the confirmation (its claim stub tears off with your HW reference). Runner-up was a counter conversation (chat); it lost because chat is slow to scan and to correct. Its voice survives in the step questions ("What does the bike need?", "Who should we call?").
- **Prices and turnaround first.** First-time visitors look for cost and timing, so every service row shows price and turnaround before anything is asked.
- **Not sure is a full option**, with the brief's wording, a free-inspection price cell, and an optional "What is going on with it?" box. It flows through to the tag and confirmation like any service.
- **Fast on a phone.** One question per screen, sticky bottom bar with the Next button in thumb reach and a one-line running summary, large targets (option rows 56 px and up, buttons 48 px), correct `type`, `inputmode` and `autocomplete` on inputs, Enter in a text field moves on, E-bike diagnostic preselects E-bike.
- **Regulars:** an opt-in "Remember my name, phone and bike on this phone" prefills the details step next time, with a visible "Forget my details" control. Stored only in this browser.
- **Never lose entries.** Back button, the step list, Change links and the browser back button all move between steps without clearing anything. After a Change link, Next returns straight to the review.
- **Errors** use the brief's text and my additions in the same voice. Each is shown inline next to its field, the field is marked invalid and described by the message, the first problem gets focus, and a polite live region announces the count and messages.
- **Slot filled during booking** returns to the drop-off step with that slot now Full, a role="alert" message "That slot just filled. Pick another time.", focus on the step question, and every other entry kept; Next then goes straight back to review.
- **No slots on a day**: one of the 10 days is fully booked; picking it shows "[day] is fully booked" with the next day that has room and a button to show it.
- **Type:** Atkinson Hyperlegible for everything read and typed (clear digits for prices and times on a phone in a hurry; its slashed zero is part of that legibility). Barlow Condensed for the printed parts: questions and the tag's stationery labels.
- **Color:** cool bench grey page so the manila tag is the only warm object; ballpoint blue means "your choice" (selected rows, tag values, primary action); red only for errors, always with text and an icon.
- **Light theme only**, on purpose: the concept is a paper tag, and nothing in the brief asks for dark mode. A rider with a dark system preference gets the light page. Worth revisiting.

## Signature moment
The tag writes in each answer in blue (260 ms left-to-right reveal), and on Confirm the claim stub tears along the perforation and drops away slightly turned, showing the reference. Reduced motion: values fade in over 120 ms and the stub separates without rotating or animating. At 390 px the tag is visible at review and confirmation; earlier steps show the one-line summary in the bar.

## Assumptions
- Availability is representative: generated per date from a fixed seed, so it is the same on every visit for a given day. Slots less than 30 minutes away today are not offered. The page says it is a prototype in the footer and on the confirmation.
- "Next 10 open days" means the next 10 Tuesday-to-Saturday dates that still have slot times in the future.
- Phone validation only checks for at least 7 digits, to avoid rejecting real numbers.
- No payment terms are shown, because the brief gives none.
- Dates and times follow the visitor's locale (Intl); the shop hours line uses the brief's wording.
- The slot-filled case is triggered by a labeled prototype switch in the footer, since a static prototype has no other way to race.

## Suggestions beyond the deliverable
- Add to calendar (.ics generated in the browser) on the confirmation.
- A real availability service with a hold on the chosen slot while the rider fills in details.
- An SMS confirmation and a cancel link for after booking (out of scope: "before confirming" only).
- Dark theme, if analytics show riders use it.

## Quality gate
- Purpose: Pass. At 390 and 1280 the first screen shows the question, prices and turnaround, and the Next button (screenshots).
- Hierarchy: Pass. Question, then option rows, then the one primary button; the tag is the secondary focal point at 1280 (screenshots).
- Composition: Pass. One left edge for header, steps and questions; the tag column is its own edge. Option rows are radio controls, not decorative cards; no shadows.
- Affordance: Pass. Every control is a native button, radio, checkbox or input. One primary style (blue) used only for Next/Confirm; one secondary style.
- Workflow: Pass. Scripted at 390 and 1280: empty Next error, Not sure with description, full day empty state and jump, three details errors, bad email, Change from tag and return to review, browser back keeps entries, simulated slot-filled recovery, pending state, confirmation, Book another bike. Remembered details prefill on return.
- Accessibility: Pass for what was checked. axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice) on 16 states across 390 and 1280: no violations. axe could not decide contrast for some text on the tag and selected states, so I computed those pairs by hand: lowest text pair 4.76:1 (#5F6873 on the page), control borders 3.43:1 or higher. A keyboard-only pass at 390 with reduced motion completed the whole flow (Tab, arrow keys in radio groups, Space, Enter); focus moved to each step's question and to "You are booked." Focus ring is 3 px solid blue. No horizontal scroll at 320, 390 or 1280, or at 200% root text size at 1280. Screen reader not tested.
- Responsiveness: Pass. 320, 390 and 1280 rendered; the narrow layout is recomposed (tag at review, sticky action bar), not shrunk.
- Content: Pass. Only the brief's shop, services, prices, slots and messages; added copy is instructional. Prototype status is labeled.
- Engineering: Pass. No console or page errors in any run; no external requests recorded (all requests went to the local server).
- System fidelity: Not applicable (Creative freedom).
- Distinctiveness: Pass. Tell scan: no Floor tells found; Reflex items kept with reasons (bordered option rows as radio controls, numbered steps as a real sequence, caps only on the tag's printed labels and the small page title, blue as ballpoint ink). The manila tag is the only warm surface, so the cream-and-serif look is avoided.
- Craft: Needs work, minor. The mobile review places the tag below the expectations list, so on a short phone the bar covers part of the tag until you scroll. Heading at 200% wraps over two lines at 1280, which is fine but heavy.

## Verified
Rendered with Playwright Chromium (headless shell 143) at 320, 390 and 1280 px; screenshots of every step and state judged by eye; axe-core on 16 states; scripted keyboard pass; reduced-motion render; fonts blocked at 320 (falls back to Arial, layout holds); 200% root text size at 1280; request log for external requests; computed transform of the torn stub in both motion modes.

## Not verified
- Screen reader output (NVDA, VoiceOver, TalkBack) end to end. The markup is built for it, but I did not listen to it.
- Safari and Firefox, and real phones. `:has()` is used for selected-row styling; without it, native radios still show the choice.
- Animation smoothness and timing: only end states and one incidental mid-reveal frame were seen in screenshots.
- The "under two minutes" criterion with real people.
- Fallback fonts on macOS, iOS and Android (only Windows Arial was rendered).
- Performance on a throttled profile.
