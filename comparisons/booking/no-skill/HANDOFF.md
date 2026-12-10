# Handoff: Halfwheel booking prototype

## What was built

A clickable booking prototype for Halfwheel Bike Repair: one page, four steps, a confirmation. It is plain HTML, CSS and JavaScript with no build step and makes no network requests.

- `index.html`: the page
- `assets/style.css`, `assets/app.js`: styles and behavior
- `assets/fonts/`: Bricolage Grotesque (headings) and Figtree (body), both SIL OFL 1.1, with license texts
- `assets/LICENSES.md`: source, author and license for every asset
- `screenshots/`: rendered at 390 px and 1280 px

## Direction

The idea is "talking to the mechanic who will fix your bike". Each step heading is a plain question in the shop's voice ("What is going on with the bike?", "When can you drop it off?", "Who are we calling?"). A short "From the bench" note sits under each one. As you choose things, they fill in a manila repair tag, the paper tag a shop ties to your bike. On desktop the tag sits beside the form. On review it becomes the main content, and on confirmation it shows the reference number. Colors are workshop colors: warm paper, near-black ink, and one rust-orange accent.

## Flow

1. **Repair.** Seven cards with price, a plain-language symptom line and the usual turnaround, so cost and time are visible before anything else. "Not sure" is the last card, dashed and marked "Free check". A link in the bench note picks it directly and opens an optional "What is it doing?" box.
2. **Drop-off.** Ten open days (Tuesday to Saturday, from tomorrow) in a 5 by 2 grid, each showing how many times are open. The first open day is preselected. Times run 8:00 to 11:00 every 30 minutes, 3 bikes each, showing "2 spots", "1 spot left" or "Full". Availability is made up but stays the same for a given date. The third day is always fully booked to show that state: it explains itself and offers a button to jump to the next day with room.
3. **Details.** Name, phone, optional email, bike type (six large chips), optional note. Choosing the E-bike diagnostic preselects E-bike.
4. **Check and book.** The full repair tag with a Change button on every row, the price, Back, Book drop-off, and "Cancel and start over" with an inline confirmation.
5. **Booked.** The exact confirmation line from the brief, the tag with its HW reference, and what to do on the day ("Bring your charger" for e-bikes). "Book another bike" keeps the name and phone.

## States covered

- Validation: an error summary at the top of the step gets `role="alert"` and focus, with links that move to each field. Inline messages are tied to fields with `aria-describedby` and `aria-invalid`. The brief's error text is used word for word.
- Slot filled during booking: open the "Prototype controls" in the footer and tick "When I press Book drop-off, my slot fills first". On Book, you go back to step 2. You see "That slot just filled. Pick another time." The slot now shows Full, and everything else you entered is kept. The button then reads "Save and go back to check".
- No slots on a day, success, and a mobile layout at 390 px.
- Going back without losing entries: Back buttons, the browser Back and Forward buttons (history state per step), and sessionStorage all keep what you typed. Change from review returns straight to review.
- On phones, Back and Next sit in a sticky bar with a one-line summary of the current choice.

## Verification

Run with Playwright and Chromium, using the scripts in `work/` (not shipped):

- axe-core (WCAG 2.0, 2.1 and 2.2 A and AA, plus best practice) on every step and state at 390 px and 1280 px: no violations.
- No horizontal scrolling at 390 px or 1280 px on any step.
- Zero requests outside the page's own files.
- Keyboard-only pass at 390 px, from Not sure through to confirmation, using Tab, arrows, Space and Enter: completed.
- Browser Back and Forward on step 3 kept the entered name.

## Decisions and limits

- Some wording was added in the shop's voice: symptom lines, the "From the bench" notes and the "On the day" list. No policies were invented beyond the brief. Prices, hours, slots, turnaround and error text are from the brief.
- Name and bike type are required. The brief lists them but does not say they are optional. Their error messages were written to match the brief's style.
- Phone numbers are accepted with 7 to 15 digits in any format.
- The reference number is random. No booking is stored and nothing is sent. The footer says the shop is fictional.
- Not tested with a real screen reader. The structure (labels, fieldsets with legends, live announcements when the day changes, focus moved to each step's heading or error summary) is built for one.
