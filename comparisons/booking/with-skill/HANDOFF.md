# Hand-off: Halfwheel booking prototype

One clickable booking flow at `index.html`, plain HTML, CSS and JavaScript, no build step, no runtime network requests. Plan: `PLAN.md`.

## Decisions traced to the brief

- **The repair tag as the organizing idea.** "Feels like talking to the mechanic who will fix your bike": the booking fills in the paper tag the mechanic ties to your handlebar, and booking stamps it with the HW reference. The tag is also the running summary and the review step, so review costs no extra screen.
- **Prices and turnaround on every service row, first thing on the page.** Acceptance criterion; first-time riders look for cost first.
- **Not sure is a full option**, with an optional "what is the bike doing?" box and "Inspection is free." Acceptance: a rider who does not know what is wrong can still book.
- **Four short steps, few fields.** Overturns "I have to call or fill a long form". Only name and phone are required. The first day with room is preselected; the e-bike diagnostic preselects E-bike; "Book another bike" keeps name, phone and email for regulars.
- **Slots show their three spaces** ("2 left", three small marks), full slots stay visible and disabled, a full day shows an empty state with a button to the next open day.
- **Honest copy in the shop's voice.** The brief's own error and confirmation text is used word for word. "Usually ready" dates are computed from turnaround over open days and labeled "usually". Not sure says "depends on what we find".
- **Back never loses anything.** Each step has a URL hash, so the phone's back button steps back; entries are kept in sessionStorage across Back, browser back and reload.
- **Type:** Barlow Condensed for printed things (headings, tag labels, prices, stamp); Atkinson Hyperlegible for everything read and typed, chosen for legibility of phone numbers and HW codes. Its slashed zero is deliberate in that face and shows in times ("8:00").
- **Color:** cool shop-floor grey so the manila tag is the one warm object; workshop green for actions and selection; violet only for the stamp; red only for errors, always with an icon and text.
- **Theme:** light only (reason in the plan). Dark mode is a suggestion below.

Changed during the build after looking at renders: the stamp first covered the drop-off and ready lines, so the tag now grows a clear area for it at the bottom; the phone tag shows only service and drop-off before review (it was pushing the step down), lies sideways with its hole on the left, and opens fully at review; dates and times use non-breaking spaces so "8:00 AM" never splits.

## Borrowed from references

None given in the brief. Nothing was borrowed.

## Assumptions

- Name is required (needed to label the bike); the brief gives no error text for it, so the copy is "Enter your name so we know whose bike it is." Also written here: "Pick a drop-off time." and "Check the email address, or leave it blank. It is optional."
- A phone number is valid with 7 to 15 digits, in any format.
- The 10 open days start tomorrow. Availability is sample data (deterministic per date, one full day, some full slots), labeled as such in the footer.
- Dates and times use the visitor's English locale (for example "Wednesday, December 16" and "8:00 AM" in US English).
- "Slot filled during booking" is shown with a clearly labeled prototype switch in the footer; it fires once.
- No holidays are known, so none are closed.

## Suggestions beyond the deliverable

- Dark theme, checked on its own terms.
- "Remember me on this phone" for regulars (opt-in localStorage of name and phone).
- Sending the confirmation by text message, and an add-to-calendar file.
- A real availability service with slot holds during review, so "That slot just filled" becomes rare.

## Quality gate

- Purpose: Pass. At 390 and 1280 the first screen shows the heading, the four steps and the service list with prices (screenshots `w390-1-service`, `w1280-1-service`).
- Hierarchy: Pass. One primary green button per step; Back and Start over are visibly quieter; the tag is the second focal point on desktop.
- Composition: Pass. Task column and tag share the top edge on desktop; phone recomposes (compact tag above the step, full tag at review).
- Affordance: Pass. Options are real radios with visible selection by fill and dot or inversion, not hue alone; informational text (slot capacity, tag labels) is not styled as controls; Change buttons are the same everywhere.
- Workflow: Pass. Verified by script: errors at each step, full day and next-open-day jump, slot filled during booking (returns to step 2 with the brief's message, keeps all other entries), Back, browser back, reload, Start over (asks first, Escape closes), success, Book another bike, deep link to `#review` with nothing chosen redirects to the service step.
- Accessibility: Pass for what was checked, not a conformance claim. axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice) reports 0 violations in every state at 1280, 390 and 390 with reduced motion. Keyboard-only run completed the whole flow from skip link to confirmation. Errors set `aria-invalid`, are tied with `aria-describedby`, move focus to the first problem and are announced through a polite live region. Focus moves to each step heading on step change. Touch targets are 44 px or more. A real screen reader was not used (see below).
- Responsiveness: Pass. No horizontal scroll at 1280, 390 and 320 px in every state checked, including with webfonts blocked.
- Content: Pass. Brief's prices, turnaround, hours, address and copy; sample availability labeled; prototype status stated in the footer and on the success screen.
- Engineering: Pass. No console errors; no requests outside the page's own origin; no dependencies at runtime. Fonts: 4 woff2 files, about 79 KB, `font-display: swap`, two preloaded.
- System fidelity: does not apply (Creative freedom, greenfield).
- Distinctiveness: Pass. Tell scan: no gradients, no cream page, no cards in cards, no eyebrow labels outside the tag (where caps reproduce a printed form), no arrows on buttons, no middle dots, no "Submit". Signature moment is the tag being written and stamped; it works with reduced motion (crossfade only).
- Craft: Pass, with one note: Atkinson Hyperlegible's slashed zero makes times look slightly technical; kept for legibility of phone numbers and references.
- Motion: Not verified. Screenshots were taken after animations finished, so the end states of the step slide, ink line and stamp were seen, and the reduced-motion run was rendered and completed, but the motion itself was not watched.

## Verified

- Screenshots at 1280 and 390 px of every step and state: service, service error, Not sure, time, full day, details, details errors, review, start over, slot filled, booked; plus 390 with reduced motion, 320 px, keyboard focus, and webfonts blocked (Arial fallback).
- axe-core with Playwright and Chromium in all of those states: 0 violations.
- Keyboard-only pass through the whole flow in Chromium.
- Network log: no request leaves the page's own origin.
- Confirmation text matches the brief's pattern exactly.

## Not verified

- A real screen reader (NVDA, JAWS, VoiceOver, TalkBack) end to end; announcements were checked through the live region's text and ARIA attributes only.
- Safari, Firefox and real phones; only Chromium was rendered.
- The two-minute target with real people; a scripted run takes about 2.5 seconds and needs 8 taps plus typing a name and phone.
- Platform font fallbacks other than Arial on this machine (Arial Narrow was not installed, so the condensed fallback was not seen).
- Throttled-network loading and layout shift.
- Text resized to 200% by browser text-only zoom; reflow at 320 px was checked instead.
