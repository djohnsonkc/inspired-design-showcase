# Theme switcher contract

The home page comes in five themes. Each is built separately by the skill from its own brief, so each looks different. This contract is what every theme shares, however it is styled. Each theme build receives this file with its brief.

## Themes and locations

Five themes, always listed in this order, with these exact names:

| Order | Name | Id | Page |
| --- | --- | --- | --- |
| 1 | Editorial | `editorial` | `index.html` (the site root, the default) |
| 2 | Systems | `systems` | `themes/systems/index.html` |
| 3 | Studio | `studio` | `themes/studio/index.html` |
| 4 | Launch | `launch` | `themes/launch/index.html` |
| 5 | Exhibit | `exhibit` | `themes/exhibit/index.html` |

All links are relative so the site works under `https://djohnsonkc.github.io/inspired-design-showcase/` and from a local folder. From the root page, Systems is `themes/systems/`; from a theme page, Editorial is `../../` and Studio is `../studio/`.

Each theme's records (ABOUT.md and PLAN.md) live in `themes/<id>/`, including `themes/editorial/` for the root page.

## Content

- Every theme presents the full content of `content/site-content.md`: every section, list item, table row, command and link. No added claims.
- Every section carries the section id given in that file, on the element that contains it: `introduction`, `what-it-is`, `philosophy`, `how-it-works`, `ambition`, `modes`, `design-systems`, `quality`, `installation`, `compatibility`, `examples`, `about-these-themes`, `credits`. Each id appears once per page.
- The content is in the HTML document itself, not fetched or generated only by script, so it can be read, indexed and checked.
- If a theme hides a section behind an interaction (a panel, a step, a stage), arriving with that section's id as the URL fragment reveals it and moves focus or scroll to it.

## The switcher

Placement and semantics:

- Present on every theme.
- First interactive control in the reading order after the skip link. The skip link comes first and targets the main content.
- Reachable and operable by keyboard alone, with a visible focus indicator, and announced correctly by screen readers.
- Lists the five names above, in the order above, as links to the theme pages, inside a navigation landmark with an accessible name that says it chooses the theme (for example "Theme").
- The current theme is marked visually and with `aria-current="page"`, and is not presented as if it were a different action.
- It may be shown open, or as a disclosure: a button (with `aria-expanded`) that reveals the same list. If it is a disclosure, the button is the first control, Escape closes it and returns focus to the button, and the current theme's name is part of the button's accessible name.
- Because the options are ordinary links, switching works with JavaScript off.

Behavior when a reader chooses a theme (JavaScript enhancement on top of the links):

1. Store the chosen id in `localStorage` under the key `inspired-design-showcase.theme`. Wrap every read and write in `try`/`catch`; failure to store never blocks navigation.
2. Keep the reader's section where possible: find the shared section currently in view (the last section whose top is at or above 30 percent of the viewport height) and navigate to the target page with `#<section-id>` appended. If none is in view, navigate without a fragment.
3. Navigate to the target theme's page. Choosing the current theme does nothing.

Remembering the choice:

- No page redirects. The root page (`index.html`) always opens as Editorial, and each theme page always shows its own theme.
- Arriving on a theme page by any route (switcher, link or address bar) stores that theme's id, so the stored value is always the last theme the visitor saw.
- The stored id is used only by the back links on the examples index and the comparison landing page, so they return the visitor to the theme they came from. Those links point to the site root by default and are rewritten by script to the stored theme's page.
- An unknown or missing stored value is ignored, and the back link stays on the site root.

## Transitions

- Web: cross-document View Transitions as progressive enhancement, opted in with `@view-transition { navigation: auto; }` in each page's CSS. Browsers without support navigate normally.
- Under `prefers-reduced-motion: reduce`, the transition is removed or reduced to a short crossfade with no movement.
- A theme may name its own view transition elements, but nothing depends on the other theme using the same names.

## Required links

Every theme links, visibly and in its content flow or navigation, to:

- The examples index: site path `examples/`.
- The comparison: site path `comparisons/booking/`.
- The skill repository: `https://github.com/djohnsonkc/inspired-design-skill`.

## Runtime constraints

- No network requests at runtime. Fonts, scripts, images and any libraries are files inside the theme's own folder (for the root page, `themes/editorial/assets/`), referenced by relative paths. The only external URLs are ordinary links the reader chooses to follow.
- Every asset folder has a `LICENSES.md` recording each file's source, author and license. Fonts are openly licensed (for example SIL Open Font License).
- No build step: plain HTML, CSS and JavaScript that GitHub Pages serves as is.
- Works at 390 px and 1280 px wide without horizontal scrolling, and meets WCAG 2.2 AA.

## How this is checked

In Phase 2 each theme is checked for: all section ids present once; the switcher first after the skip link, with the five names in order and the current one marked; keyboard operation of the switcher; section kept across a switch; the three required links; no runtime network requests; axe with no violations.
