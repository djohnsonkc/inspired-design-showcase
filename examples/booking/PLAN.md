# Plan: Halfwheel booking prototype

Mode: Create. Policy: Creative freedom (from the brief). Ambition: Balanced (stated in the brief). Deliverable: one clickable booking flow, plain HTML, CSS and JS, no network at runtime.

Unattended build: no one to confirm with, so the brief is used as written and the decisions below are recorded instead of asked.

## Context
- Who: everyday riders on a phone, often with a broken bike, wanting it done in a minute or two. First-timers look for cost and drop-off time; regulars want speed; many do not know what service they need.
- Wrong expectation to overturn: "I'll have to call" or "this is a long form".
- One job: book a drop-off slot for the right service without calling.
- No references in the brief, so there is no Borrowing note. Nothing is imported from outside the brief.

## How it works (before how it looks)
Four short steps, one question each, written in the shop's voice:
1. **Service**: "What does the bike need?" Seven options with price and turnaround on every row, visible before anything else is asked. "Not sure" opens an optional "What's going on?" box and says inspection is free.
2. **Drop-off**: "When can you drop it off?" Next 10 open days (Tue to Sat), then the 7 slots of the chosen day (8:00 to 11:00, every 30 min, 3 bikes each). Each slot says how many spots are left, or Full. A fully booked day shows an empty state with a button to the next day that has room.
3. **Details**: "Who should we call?" Name, phone, email (optional), bike type, note (optional). Correct input types and autocomplete. E-bike diagnostic preselects e-bike. Opt-in "Remember me on this phone" prefills next time (regulars).
4. **Review**: the full repair tag, each line with a Change button that jumps to that step and comes back. "Confirm booking" shows pending, then the confirmation.

Confirmation uses the brief's sentence exactly, plus price/turnaround reminder, address, and "Bring your charger" for e-bike diagnostic. "Book another bike" starts over (keeps details).

States: no slots on a day; slot filled during booking (prototype switch in the footer forces it, then the flow returns to step 2 with that slot marked Full, the error "That slot just filled. Pick another time." announced, everything else kept); validation errors with the brief's text; pending; success; back via Back button, step list, Change links and the browser back button (history state per step), never losing entries; 390 px.

Errors: inline under the field, field gets `aria-invalid` and `aria-describedby`, first invalid field focused, and a polite live region announces the count and the messages. New errors I wrote in the same voice: "Pick a drop-off time.", "Enter your name so we know whose bike it is.", "Pick the kind of bike.", "Check the email address, or leave it blank."

## Divergence (three organizing ideas)
1. **The repair tag** (the subject's object). Booking is filling in the paper tag that will hang on your handlebars. The tag fills in as you answer; at confirm its claim stub tears off and becomes your reference. **Chosen.** It makes progress and the summary one thing, and it is what the mechanic actually writes when you hand over a bike, so it carries "talking to the mechanic who will fix your bike".
2. **Counter conversation** (people and rituals). The mechanic asks, you answer, as a chat. Runner-up: closest to the voice brief, but chat UIs are slow to scan and to correct, against "fast" and "change before confirming". Its voice is kept in the step headings instead.
3. **The drop-off rack** (mechanism and data). Each slot is a rack with three hooks; you hang your bike on a free hook. Honest about capacity, but it makes time the main idea when service and cost are what first-timers look for first.

## Concept in each avenue
- Composition: question on the left, the tag on the right at 1280; at 390 the step fills the screen, a sticky bottom bar holds the running tag line and the Next button in thumb reach, and the full tag appears at review.
- Type: Barlow Condensed (600/700) for the printed parts of the tag and step questions, like shop stationery. Atkinson Hyperlegible (400/700) for everything people read and type: designed for legibility, clear digits for prices and times on a phone in a hurry.
- Color: cool bench grey page so the manila tag is the one warm object; ballpoint blue ink marks "your choices" (selected rows, filled-in tag values, primary button). Red only for errors, always with text.
- Imagery: none beyond the tag itself, drawn in CSS (punched hole with reinforcement ring, string, perforation). No photos needed.
- Content: shop voice, "we", plain verbs. Real brief content only.
- Behavior: the tag writes in each answer; the stub tears off on confirm.

## Palette
| Token | Value | Role |
|---|---|---|
| --bench | #E9ECEE | page, cool so the tag reads as warm paper |
| --paper | #FFFFFF | option rows and inputs |
| --ink | #1B2026 | text |
| --muted | #4F5965 | secondary text (>= 6:1 on bench) |
| --line | #757F89 | control borders (>= 3:1 on white and on the page) |
| --pen | #2142A0 | ballpoint blue: selection, tag values, primary action |
| --manila | #EBD9A6 | the repair tag |
| --error | #B0241B | error text and borders |

## Type scale
Questions 2.25rem/1.75rem mobile (Barlow 700). Tag print labels 0.8125rem caps (Barlow 600, the tag's printed field names only). Body 1.0625rem Atkinson. Prices and times use tabular figures. Fonts self-hosted: 4 woff2 files, about 80 KB, `font-display: swap`, fallbacks with size-adjust (Arial for Atkinson; Arial Narrow / condensed sans for Barlow).

## Layout
Concept: the question you are answering and the tag you are filling sit side by side, because the tag is the progress.
```
1280                                          390
+-------------------------------------------+ +-------------------+
| Halfwheel Bike Repair   412 Linden St     | | Halfwheel  hours  |
| Tue-Sat 8:00-18:00. Drop-off only.        | | 1 2 3 4 steps     |
+--------------------------+----------------+ | What does the     |
| 1 Service 2 Time 3 You 4 |  o REPAIR TAG  | | bike need?        |
| What does the bike need? |  Service  ...  | | [Flat tire  $15]  |
| [Flat tire   same day $15]| Drop-off ...  | | [Brakes     $25]  |
| [Brake adj.  same day $25]| Name     ...  | | ...               |
| ...                      |  Bike     ...  | | [Not sure  free]  |
| [Not sure   free check]  | - - - - - - -  | +-------------------+
|            [Back] [Next] |  stub HW-____  | | Tune-up $75 [Next]| sticky
+--------------------------+----------------+ +-------------------+
```
Alignment: one content column edge shared by header, steps and questions; the tag column is its own edge.

## Signature moment
The repair tag. Each answer is written onto the tag in ballpoint blue (short left-to-right reveal, 220 ms). On confirm, the claim stub tears along the perforation and drops away slightly turned, revealing "You are booked" with the HW reference on the stub. Reduced motion: values appear with a 120 ms fade, the stub separates without movement. Designed transitions for main state changes: step change (short fade/slide of the question, focus moves to the new question heading), error appearance (no shake; instant), pending dots on Confirm.

## Theme
Light only, deliberately: the concept is a paper tag and a printed shop ticket, the page is short-lived, and the brief asks for no dark mode. Recorded in the hand-off as a gap to revisit. `color-scheme: light`.

## Default check
- Manila tag on a page: would not choose for another product; comes from the subject. Kept.
- Warm cream plus serif plus terracotta tell: avoided; the page is cool grey, the only warm surface is the tag, no serif.
- Blue primary: chosen as ballpoint ink that fills in the tag, one meaning (your choice / act). Kept with that reason.
- Option rows as bordered boxes: they are radio controls that need visible 3:1 boundaries and large targets, not decorative cards. Kept, no shadows, no hover lift.
- Step numbers 1 to 4: a real sequence. Kept.
- Caps labels: only the tag's printed field names, as on real stationery; no eyebrows above headings.
- Buttons name the next thing ("Next: pick a time", "Confirm booking"), not "Continue".
- Sticky bottom bar on mobile: needed because seven rows push Next below the fold; scroll padding keeps focused fields visible above it.
- Prototype honesty: a footer note and a line on the confirmation say nothing was sent.
