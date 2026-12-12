# Friendly Phone

A marketing site and lightweight interactive demo for **Friendly**, a fictional smartphone built around one idea: *Keep it simple. Keep it consistent.*

Friendly Phone is a design concept created to evaluate the [Inspired Design](https://github.com/djohnsonkc/inspired-design-skill) skill. It is not a real product or mobile service. Nothing on the page dials, sends or stores anything.

## Run it

No build step and no dependencies. Serve the folder with any static server, for example:

```bash
python -m http.server 5173
# then open http://127.0.0.1:5173
```

(Opening `index.html` directly from disk will not work because the scripts are ES modules.)

## What's here

| Path | What it is |
|---|---|
| `index.html` | The marketing page: interactive hero, how it works, rules, people, closing |
| `css/tokens.css` | Shared brand tokens and self-hosted fonts |
| `css/phone.css` | Device frame and the phone interface |
| `css/site.css` | Marketing layout, scenes and responsive recomposition |
| `js/phone.js` | The phone interface component. Every phone on the page, illustration or demo, is this one component |
| `js/data.js` | Shared sample data (contacts, calls, conversations, example owners) |
| `js/site.js` | Page behavior: hero intro, hero phone engagement, sticky story, things to try |
| `js/icons.js` | One stroke icon family and the brand mark |
| `docs/design-plan.md` | Brief, three directions, plan, palette, type and tell scan, written before building |
| `docs/inspired-design-evaluation.md` | Quality gate and a candid evaluation of the skill |
| `CREDITS.md` | Fonts, icons and placeholders |

## The demo

The hero phone *is* the demo, and it belongs to Ruth, 81. On every load, a 2.5-second intro shows a cluttered phone and its notifications settling into Friendly's six places. Any key, click, scroll or touch skips it, and it never plays with reduced motion. The phone rests at an angle and turns to face you while you use it (on smaller screens it faces you from the start). The words beside it change to suit whichever place is open.

It covers Home, Phone (Favorites, Recent, All with search, a keypad and a simulated call), Messages (conversation list, threads, replies, New message), Camera (photo, video, flip, last photo) and Photos ("Shared with me" grouped by who sent them, albums, a large photo view; "My photos" includes anything taken with the demo camera). "Send in a message" is shown but not built. Navigation, Weather and All Apps keep their places and open a sheet explaining they aren't part of this demo. State resets on reload.

## Photography

The brief calls for lifestyle photography of older adults. None was supplied and none could be sourced in this session, so the page uses one clearly labeled, art-directed placeholder that describes subject, light and crop at its final aspect ratios. Contact photos use monogram cards until real portraits arrive. Every person already has an image slot: save AI-generated portraits to `assets/people/` and family photos to `assets/photos/`, using the filenames and prompts in `docs/image-prompts.md`, and they appear on reload. The lifestyle photograph has a slot too.

Until the images exist, the browser console shows 404s for the missing files. That's expected.
