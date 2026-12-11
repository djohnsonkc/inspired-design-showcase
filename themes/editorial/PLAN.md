# Plan: Editorial theme

Skill: inspired-design, step 4. Mode: Create. Policy: Creative freedom for the page; the shared switcher is Strict (used as its README says, tinted only through its three properties). Inspiration: none, so there is no Borrowing note. Every word comes from `content/manifesto.md`.

## Hierarchy, flows and states

- Single most important job: read the whole manifesto comfortably, start to finish.
- First screen: the title page. Title, tagline and line, and nothing else, so the idea lands before the first scroll. Then the edition notice (this-theme card), then a contents page that is the section navigation.
- Flows: read in order; jump from the contents to a chapter; compose and copy a brief; copy the install command; follow links to the skill, the template, the condensed instructions and the other seven themes; switch themes with the shared switcher.
- States: composer empty, partly filled, filled, copied, copy failed, reset (texts exactly as the manifesto defines them); install copy succeeded and failed; arrival at `#<id>`; first visit (no hash); keyboard focus; mobile; reduced motion (nothing moves anyway); light and dark.

## Concept

**The manifesto as a short, well-made book.** Front matter (title page, edition notice, contents), seven chapters, and a colophon. Book conventions do the page's work: the edition notice holds the this-theme card, the contents page is the navigation, "the other editions" is the eight-designers list, and the colophon holds the footer.

- Composition: one reading column with a book's margins; chapter numbers hang in the outer margin at wide widths and sit above the heading when narrow.
- Typography: one text face built for long reading on screens, at reading sizes, carrying the whole identity.
- Color: paper and ink, plus one bookcloth blue used for links, chapter numbers and the ribbon.
- Imagery: none. Type and space are the image.
- Content: in manifesto order, because a book is read in order.
- Behavior: nothing moves. The page responds to use only by marking where you are.

## Three directions

1. **The short book (chosen).** Title page, edition notice, contents, chapters, colophon. A reading column with real book proportions and a ribbon bookmark. Fits the brief's own words ("the manifesto as a short book", "reads like a well-made book") and its most important job: sustained reading.
2. **The commonplace book (runner-up).** A main text with marginalia: facts, commit hashes, dates and the table detail moved into sidenotes beside the prose, as a reader's annotated copy. Distinctive and literate, but it splits the reading line, collapses awkwardly on phones and makes the evidence harder to read as a table. Runner-up because it serves "literate" well but hurts "comfortably from start to finish".
3. **The open letter.** The manifesto set as one long signed letter with no chapters, ending in the colophon as a signature. Very calm, but it hides the structure (seven principles, six steps, a table, a composer) that readers need to move between sections, and it reads as a blog post, which the brief rules out.

The first direction is also the one a reasonable designer reaches first. It is kept because the brief names it outright; the distinctiveness comes from taking the book seriously (edition notice, contents with leaders, ribbon, colophon) rather than from a costume.

## Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#fbfaf7` | `#1c1b19` | Page. A near-white uncoated stock, not cream; dark is a warm charcoal for night reading, chosen for low glare rather than tinted black. |
| `--ink` | `#1e1f24` | `#e4e0d8` | Text. Soft black, softened white in dark to cut glare. |
| `--ink-soft` | `#55565e` | `#b3afa6` | Secondary text: notices, labels, table heads (over 6:1 in both). |
| `--rule` | `#d9d6ce` | `#3a3834` | Hairlines between groups; decorative only. |
| `--edge` | `#77756f` | `#8f8b83` | Control boundaries (3:1 or more). |
| `--cloth` | `#1f3f6b` | `#a7bde0` | Bookcloth blue: links, chapter numbers, ribbon, focus ring. One meaning: "the book's own marks". |
| `--wash` | `#eeede7` | `#252422` | Code and the composer output surface. |

Why: a book is ink on paper. One cloth color, like the binding and ribbon of a hardback, is the only color, so links and place marks are unmistakable.

## Type

- **Literata** (OFL 1.1, self-hosted, variable weight and optical size, Latin subset, roman preloaded, italic on demand). Designed for long reading on screens, which is this page's job. Optical sizing lets one family cover the title and the body.
  - Title: 2.75rem to 5.25rem, weight 330, tight tracking.
  - Chapter headings (h2): 1.75rem to 2.375rem, weight 400.
  - Claims and subheads (h3): 1.1875rem, weight 620.
  - Body: 1.0625rem at 320px, 1.1875rem from 768px, line height 1.62, measure about 62 characters (max 34em).
  - Notices and labels: 0.9375rem; nothing smaller.
  - Old-style figures in running text, lining tabular figures in the evidence table.
- Commands and the composed brief: the platform monospace stack (`ui-monospace`, Consolas, Menlo), because they are code to paste.
- Fallback: Georgia, then the platform serif, with size-adjust on a local Georgia face so the swap does not shift lines much.
- Budget: two files, about 220 KB, `font-display: swap`; text shows at once in the fallback.

## Layout

One sentence: a single reading column on a page with book margins, where front matter, chapters and colophon each get the pacing a book gives them.

Why not the obvious structure: a marketing page would make each section a full-width band with cards; a book keeps one column and changes pace through space and type size instead.

```
 wide (1280)                                   narrow (320)
+------------------------------------------+  +----------------+
|              Inspired Design             |  | Inspired       |
|   Grounded in UX. Elevated by design...  |  | Design         |
|        Same words. Different designer.   |  | tagline        |
|                (title page)              |  | line           |
+------------------------------------------+  +----------------+
|        edition notice (small, left)      |  | edition notice |
+------------------------------------------+  +----------------+
|        Contents                          |  | Contents       |
|        1 What the skill believes .... 1  |  | 1 What the ... |
|        ...                               |  | ...            |
+------------------------------------------+  +----------------+
|  1  | What the skill believes      |  ]  |  | 1              |
|     | text column (34em)           | rib |  | What the skill |
|     |                              |     |  | believes       |
+------------------------------------------+  +----------------+
|              colophon (centered)         |  | colophon       |
|  [Theme: Editorial]  (72px clear)        |  | [switcher]     |
+------------------------------------------+  +----------------+
```

Alignment: one text edge shared by every section; the margin numerals hang outside it. The title page and colophon are centered, like a book's; everything else is left aligned.

## Dimensions

- Visual richness: low, type and rule only. From the brief ("low").
- Motion: still. Nothing animates; anchor jumps are instant.
- Dimensionality: flat. No shadows on the page.
- Expression: medium, through typography: the title page and the chapter openings.
- Information density: medium, for reading: one column, generous leading.
- Personality: quiet, literate.
- Interaction: minimal: links, the composer, two copy buttons.

Habit check: a serif reading face on light paper with one accent is close to this skill's habitual "cream, high-contrast serif, terracotta" look. Changed: the paper is near-white, not cream; the face is a low-contrast reading serif rather than a high-contrast display serif; the accent is a cool bookcloth blue, not clay. Kept serif because the brief's subject is a book read at length.

## Ambition

Quiet (stated in the brief). Finish lives in typography, states and detail.

## Signature moment

**The ribbon bookmark.** A narrow bookcloth ribbon with a forked end hangs over the top edge of the section you are on: on the title page at first visit, and on whichever chapter you open from the contents or reach through a `#<id>` link. Source: the ribbon sewn into a hardback. It responds to use (it marks where the reader arrived) and never moves on its own; it simply appears in the new place. Reduced-motion version: identical, because it has no motion. Supported by the contents page with dotted leaders and the edition notice set like a copyright page.

## Theme

Light and dark, following the system preference only (`prefers-color-scheme`). Reason: readers come in calm moments, often in the evening; a book page should not glare at night. No page toggle, to keep interaction minimal and leave the shared switcher as the only fixed control. The switcher is tinted in both schemes (ink on paper, inverted).

## Tell scan (plan)

- Warm cream, high-contrast serif, terracotta: avoided, see habit check.
- Newspaper pastiche: no columns, no dense rules; hairlines only where they separate groups (contents leaders, table rows).
- Numbered markers: chapter numbers 1 to 7 are kept because the chapters are a sequence read in order and the contents refers to them.
- Everything centered: only the title page and colophon, as in a book.
- Pills and badges: one "Current" marker in the editions list, required by the manifesto.
- Arrow on every link, eyebrow labels, gradient, cards: none.
- Fade-up reveals, parallax, smooth scrolling: none; motion is still.
- Flat by default: the identity is deliberate (book structure, type, ribbon), not omission.
