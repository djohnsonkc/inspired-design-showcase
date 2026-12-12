# Friendly Phone: design brief and plan

Produced with the inspired-design skill (commit 21b69f7). Mode: **Create**. Policy: **Creative freedom** (greenfield, no existing system). The revised scope in the request outranks the PDF; the PDF wireframes are information architecture, not styling.

## Brief (filled from the request and PDF; guesses marked)

**Who**
- Older adults who find current smartphones fiddly; families giving a child a first phone; anyone who wants a quieter phone. Visitors to the marketing site are often the buyer for someone else (an adult child shopping for a parent) (guess).
- Many readers have reduced near vision or less fine motor precision, so the marketing page itself must be comfortable for them, not only the phone UI.

**What**
- Surfaces: (1) marketing site, (2) phone interface shown as illustrations and one lightweight interactive demo.
- **Marketing site, single most important job:** make visitors want this phone, then get them to *try the phone* in the demo.
- **Phone interface, single most important job:** reach the person you want in one or two presses, and always know how to get Home.
- Real content: tagline, the six destinations, PDF sample data (Mom, Dad, Sarah, James; 2 missed calls; 5 unread messages). No metrics, testimonials, prices or availability exist, so none are shown.
- States: badges (zero hidden, 99+ cap), Recent clears missed calls, reading a thread clears that thread's count, search no-results, keypad empty, call in progress, camera capture and video recording, scenes for unbuilt destinations, reduced motion, narrow widths.

**Feel**
- Desirable but not flashy. Calm but not clinical. Grown-up but not "senior". Warm but not cute.
- Ambition: **Showpiece** for the marketing site (the request says premium, cinematic, portfolio); **Quiet** for the phone UI (restraint is the brief).

## Three directions

1. **Everything has its place (chosen).** The phone is a home where nothing moves: six places, each always in the same spot, the same color and the same shape. Everything opens from where it lives and returns there. On the page, the phone itself stays put while the story moves around it.
2. **Faces first (runner-up).** People are the interface; a portrait-led editorial page with the phone as a picture frame. Strong emotionally, but it depends on photography this session cannot source, and it under-sells the consistency idea in the tagline. Its best idea survives in the Phone sheet's photo cards and the "Different people" section.
3. **The flip.** The flip phone's open and close as the page's motion metaphor. Rejected: the product is a touchscreen slab, so the metaphor misdescribes the hardware and drifts into nostalgia (a retro costume).

## How the concept shows

| Avenue | Expression |
|---|---|
| Composition | A sticky phone that holds its position while the narrative scrolls past; the 2 x 3 plan of six places recurs as the brand mark and as the page's anchor. |
| Typography | Expressive display face for the marketing voice; a hyperlegible face for everything people must read, on the page and on the phone. |
| Color | Wayfinding: each destination owns one color everywhere (tile, sheet header, marketing passage). The brand journey runs night (noise) to daylight (calm) to dusk with a lit porch light (home). |
| Imagery | The product, rendered in code with real UI, is the protagonist. Lifestyle photography is specified as art-directed placeholders (see Assets). |
| Motion | Sheets rise from the home screen and fall back to it. The signature scene makes the noise settle into six fixed places. |
| Content | Benefits in plain words; claims limited to what the design actually does. |

## Signature moment

**"Settle."** A pinned, scroll-linked scene: a night-dark stage crowded with generic app icons, badges and prompts ("Update available. Some settings have moved."). As the visitor scrolls, the noise drifts away, the background brightens to daylight and six tiles glide into their permanent places. Source: the subject's central promise. Responds to scroll position in both directions; never hijacks scroll. **Reduced motion:** no pinning; a static before and after pair with the same copy.

## Palette (roles)

| Token | Value | Role |
|---|---|---|
| day | #F2F4F1 | Daylight page field: calm, slightly sage, deliberately not cream |
| ink | #15202B | Text and primary outlines (about 15:1 on day) |
| dusk | #1B2447 | Evening field for the closing; a real deep blue, not tinted black |
| night | #0D1129 | Start of the noise scene |
| porch | #FFB238 | Porch light: the welcome accent; primary CTA fill with ink text |
| Destination hues | phone #1D7F46, messages #2459C2, camera #3A4350, photos #B8336A, navigation #0B7480, weather #B86E00 | Wayfinding, white glyphs at 3:1 or better. Phone green and Messages blue follow existing convention on purpose: recognition beats novelty for this audience. |
| alert | #C9302C | Count badges, with the number always shown (never color alone) |

## Type

- **Bricolage Grotesque** (variable, OFL): marketing display only. Its optical-size axis adds warmth and ink traps at large sizes: friendly without being rounded or childish.
- **Atkinson Hyperlegible Next** (variable, OFL): all reading text on the page and all phone UI. Designed for low-vision readers (distinct I, l, 1; open counters). The phone uses only this face: restraint is the point.
- Budget: 2 files, 165 KB total, `font-display: swap`, fallback system-ui with size-adjusted metrics.
- Marketing body is 19 px, larger than usual, because the readers include the phone's own audience.

## Layout (desktop)

```
[friendly ::]            The phone   Why it's simpler   [Try the phone]
KEEP IT SIMPLE.                         .-------.
KEEP IT CONSISTENT.                     | 10:24 |  <- real home screen,
sub + [Try the phone] [How it works]    | [][]  |     3D, staged entrance
                                        '-------'
==== SETTLE (pinned, night -> day) ====  noise -> six places
passages scroll  |  sticky phone: sheets rise per passage
promises (large type statements)
same six places, different people: three phones (parity)
TRY IT: interactive phone  |  things to try (checks off)
dusk closing: "A phone that feels like a phone again."  [Try the phone]
footer: concept disclosure, credits
```
Narrow widths recompose: no sticky stage; each passage gets its own cropped phone; the interactive demo drops its bezel and fills the width.

## Phone UI rules

- One home: time and date, six tiles (2 x 3), full-width All Apps anchored at the bottom. Badges never shift layout.
- Every place opens as a full-height sheet sliding up; **Home** sits top left on every sheet with the same word and icon. The sheet's main action always sits at the bottom (Dial a number, New message, the shutter).
- Phone: Favorites (default, 2 x 2 photo cards, no search) / Recent / All (search). Keypad and a simulated call.
- Messages: conversation list, open a thread (clears its count), reply, New message (pick a person, opens their thread).
- Camera: viewfinder, Photo / Video, shutter, Flip, last photo.
- Navigation, Photos, Weather, All Apps: honest "not in this demo" sheet so no button goes nowhere.
- Motion: 300 ms ease-out sheets, 180 ms state changes, no bounce. Reduced motion: crossfades.

## Dimensions

| Dimension | Marketing | Phone UI |
|---|---|---|
| Visual richness | High (depth, light, color journey) | Low, on purpose |
| Motion | Cinematic, one choreographed scene | Functional |
| Dimensionality | 3D device in hero | Flat with clear affordance |
| Expression | High (display type) | Low |
| Density | Spacious | Very spacious |
| Personality | Warm, confident | Calm, plain-spoken |
| Interaction | Scroll-linked story plus demo | Large direct targets, no gestures needed |

Habit check: lime-on-black, cream and serif, and purple gradients avoided; navy plus warm orange is a common pairing, kept because the dusk and porch-light idea comes from the concept, not fashion.

## Tell scan of the plan

- Three equal columns (people section): kept. Parity is the message (same layout, three lives).
- Sticky scroll story: kept. The product's promise is that the phone stays put; the stage demonstrates it.
- Fade-up on every section: avoided. Motion is limited to the hero entrance, the settle scene and sheets.
- Eyebrow labels above every heading: avoided.
- Stock imagery: unavailable; placeholders are labeled.

## Assets

Photography was needed (lifestyle images of older adults) but could not be sourced in this session. Per the skill: art-directed, clearly labeled placeholders at final aspect ratio, describing subject, crop and light. Contact photos use monogram cards in the same photo slot. The viewfinder uses a generated bokeh scene. Icons: drawn on a 24 px grid in a single stroke style, with some paths adapted from Lucide (ISC license).

## Revision 2 (after review)

- **Weather replaces Favorites** on the home screen (amber, sun and cloud). Favorites will move to the top of All Apps in a later round.
- **The signature scene moved into the hero.** The scroll-linked "settle" section is gone. Instead, a 2.5-second timed intro on a dark stage shows the clutter, then settles into the six places. It skips on any key, click, scroll or touch, plays on every load and refresh (at the owner's request; the skill would normally quiet repeat visits), and never plays with reduced motion. The real headline is in the page from the start; "Life is complicated enough." is a visual prelude hidden from screen readers.
- **The hero phone is the interactive demo.** It rests at an angle and turns to face you on hover, focus or any "Try the phone" button, then returns to the angle about two seconds after pointer and focus leave. Below 60em it faces you from the start. "Things to try" replaces the hero lede once someone starts.
- **Redundancy removed:** the separate demo section, the Home passage (the hero now shows Home) and the "Every place works the same way" passage (folded into the "Home is one press away" rule). The page went from about 18 screens to 10 at 1440 x 900.
- **Header** joins the dark hero, and its CTA hides there (the hero has its own).
- **Device rim light** in the hero, so the dusk-blue body doesn't disappear against the dusk.

## Revision 3

- **Headline type:** Bricolage Grotesque at normal width and weight 640 (direction A from `docs/type-comparison/`), replacing the condensed cut. It's sized to its column so "Keep it consistent." holds one line down to phone widths.
- **Hint:** a line under the hero phone tells people it works, in words that suit their input ("Move your pointer over the phone to try it." or "Tap the phone to try it."). It hides once they start. After the intro, the phone briefly turns toward the viewer, once.
- **Places now push in from the right** and Home steps back to the left (280 ms), at the owner's request: shorter travel feels faster. Every Home and Back button uses a back arrow. This departs from the PDF's "slide up" note.
- **Hero copy:** "Friendly is a smartphone built around the things you use every day. You choose what matters most, where it belongs, and it stays right where you left it." Choosing and arranging places isn't in the demo yet (the PDF's optional "Arrange home" screen).

## Revision 4

- **Positioned around an older owner.** The demo phone is Ruth's (81, also the first example owner). Her favorites are her daughter Sarah, her son Tom, her granddaughter Emma and her doctor; calls, messages and photos follow from that family.
- **No checklist.** "Things to try" is gone. The hero paragraph instead changes to a short benefit line for whichever place is open on the phone, and returns to the default on Home.
- **Photos is built**, kept simple: "Shared with me" is the first and default tab, because finding pictures of children and grandchildren is the main job for this owner. It groups photos by who sent them, each card showing the sender's face, a count, a "new" marker and three previews. An album shows two large photos per row with titles; the photo view has large Previous and Next buttons and a count. "My photos" holds Ruth's own pictures, including anything taken with the demo camera.
- **Sharing is called out, not built.** "Send in a message" sits at the bottom of the photo view (the consistent main-action position) and says it isn't part of this demo. The marketing copy names the feature.
- Family photos use generated stand-in images until real ones are added (`docs/image-prompts.md`).

## Revision 5

- **Badges** on Phone, Messages and Photos sit on the shoulder of their place's icon in that place's color, not alert red. Photos counts unseen shared photos; opening a person's card clears theirs.
- **People section, after the owner's mockup:** three cards, each with the person's photo, their own home screen overlapping it, and a line about their needs. "Same simple home. Different people." Each owner chose a different six: Ruth (the demo owner) Phone, Messages, Camera, Photos, Navigation, Weather; Zoe, 9, swaps in Music and Games; Mark, 64, keeps Calendar, Navigation, Weather and Music. New places: Games, Music, Calendar. Zoe and Mark replace Leo and Dana to match the supplied photos; the mockup's "Emma, 9" became Zoe because Emma is already Ruth's 18-year-old granddaughter in the demo.
- The large lifestyle placeholder in the people section was removed; the owner photos carry the imagery there.
- Fixed a focus race: going Back could briefly land on the right item, then jump to the screen title.
