# AI-generated people: prompts and drop-in slots

Every slot is already wired. Save each image as a JPEG at the filename shown, in `assets/people/`, and it appears on reload. Until then, each contact keeps its monogram card and the lifestyle slot keeps its labeled placeholder.

All people are fictional. Credit the generator in `CREDITS.md` once images are added.

## Shared art direction (prepend to every prompt)

> Documentary-style portrait photograph of a fictional person, natural window daylight, soft and warm, eye level, shallow depth of field, a calm, slightly out-of-focus home interior behind them, real skin texture with no retouching or smoothing, relaxed and genuine expression (a natural, not posed, smile), muted natural colors, no text, no logos, no phone or devices visible, no jewelry glare, head and shoulders, face centered and slightly above the middle of the frame.

Why: the photos sit side by side in a 2 x 2 grid and must read as one family (same light, framing and grade), and they are cropped both to 1 : 0.86 cards and to small circles, so the face must sit centrally.

**Format for portraits:** square, at least 800 x 800 px, JPEG about 80% quality, under 150 KB each.

## Portraits

### Priority 1: Ruth's favorites (the demo phone belongs to Ruth, 81)

| File | Person |
|---|---|
| `sarah.jpg` | Ruth's daughter, a woman in her early fifties, auburn bob, linen shirt, warm laugh |
| `tom.jpg` | Ruth's son, a man in his late forties, short beard, knit sweater, easy smile |
| `emma.jpg` | Ruth's granddaughter, a young woman about eighteen, long dark hair, bright smile |
| `lin.jpg` | Ruth's doctor, an East Asian woman in her fifties, white coat over a blouse, calm and reassuring |

### Priority 2: Ruth's other contacts (All tab, Messages)

| File | Person |
|---|---|
| `alex.jpg` | A person in their thirties with a short undercut, denim jacket |
| `ben.jpg` | A handyman in his fifties, stocky, work jacket, weathered face |
| `carol.jpg` | Ruth's neighbor, a woman in her late sixties, gardening hat pushed back |

### Priority 3: higher-resolution owner photos (people section)

The three owner photos (`persona-ruth.jpg`, `persona-zoe.jpg`, `persona-mark.jpg`) are currently cropped from the supplied mockup at 443 x 165 px, which looks soft on high-density screens. Replace them with 1330 x 495 px versions (same 443:165 framing): the person on the left half, looking happy and at ease with their phone, a warm and softly blurred home behind them, and nothing important in the lower-right third, where their home screen overlaps.

| File | Person |
|---|---|
| `persona-ruth.jpg` | Ruth, 81, silver curls, glasses, blue cardigan, laughing on a call, yellow flowers beside her |
| `persona-zoe.jpg` | Zoe, 9, long wavy light-brown hair, mustard sweater, smiling down at her phone on a sofa |
| `persona-mark.jpg` | Mark, 64, grey hair, glasses, trimmed beard, plaid shirt, smiling at his phone in his living room |

## Family photos in the Photos demo

Save to `assets/photos/`. Square, at least 1080 x 1080 px, JPEG about 80% quality. Until a file exists, a generated stand-in image is shown. These are casual family snapshots, not portraits: natural, slightly imperfect, phone-camera feel. Keep the family consistent across images (Lily is about six with curly light-brown hair; Noah is about one; Emma is about eighteen).

| File | Shared by | Picture |
|---|---|---|
| `lily-cake.jpg` | Sarah | A homemade birthday cake with six lit candles on a kitchen table, warm evening light |
| `lily-candles.jpg` | Sarah | Lily, six, cheeks puffed, blowing out the candles, family blurred behind her |
| `lily-bike.jpg` | Sarah | Lily on a small new bike with a ribbon on the handlebars, sunny sidewalk |
| `noah-steps.jpg` | Tom | Noah, one year old, taking a wobbly step toward the camera in a living room |
| `noah-park.jpg` | Tom | Noah on his dad's shoulders at a green park, laughing |
| `emma-grad.jpg` | Emma | Emma in a graduation gown and cap, holding a diploma, blue sky |
| `emma-lake.jpg` | Emma | Emma on a wooden dock at a lake at golden hour, waving |
| `ruth-roses.jpg` | Ruth (My photos) | Pink climbing roses on a white picket fence, close up |
| `ruth-sunset.jpg` | Ruth (My photos) | A sunset seen from a front porch, porch railing in the foreground |
| `ruth-tomatoes.jpg` | Ruth (My photos) | Ripe tomatoes on the vine in a backyard garden |

## Lifestyle photograph (people section)

This is the page's main emotional image: independence, confidence and connection.

> Documentary lifestyle photograph of a fictional woman in her early eighties (Ruth) at her kitchen table, laughing mid-conversation as she holds a slim dark-navy smartphone naturally to her ear (screen facing away from the camera), talking to her granddaughter. Morning sunlight from a window on the left, a mug of tea and a newspaper on the table, a lived-in, tidy kitchen. Eye level, shallow depth of field, warm natural colors, real skin texture, unposed. She is confident and at ease, not frail. No text, no logos.

| File | Crop | Size | Composition |
|---|---|---|---|
| `lifestyle-call-16x7.jpg` | 16:7 | 2400 x 1050 | Her on the left third, quiet wall and window light on the right |
| `lifestyle-call-4x5.jpg` | 4:5 | 1200 x 1500 | Centered on her face and hand |

Keep the screen facing away: an AI-drawn interface would contradict the real Friendly UI shown everywhere else on the page.

## What to avoid

- Stock-photo grins, thumbs up, or people pointing at screens.
- Frailty clichés: hospital settings, walkers, lost or confused expressions.
- Visible brands, logos or another manufacturer's phone design.
- Uncanny artifacts (hands, ears, teeth, glasses): check each image at 100%.
