# Inspired Design showcase

Same words. Different designer.

One body of content about the [inspired-design skill](https://github.com/djohnsonkc/inspired-design-skill), presented in eight complete theme designs. Every theme was built by the skill from its own brief, and one switcher, the same on every page, moves between them.

Live site: https://djohnsonkc.github.io/inspired-design-showcase/

## The eight themes

| Theme | Brief in one line | Ambition |
| --- | --- | --- |
| [Cinematic](./) (the site root) | The manifesto unfolds as a scroll-driven story. | Showpiece |
| [Swiss](themes/swiss/) | A strict grid and precise typography. | Balanced |
| [Brutalist](themes/brutalist/) | Raw, loud and deliberately unpolished, but fully usable. | Balanced |
| [Editorial](themes/editorial/) | Quiet, book-like, still and literate. | Quiet |
| [Maximalist](themes/maximalist/) | Layered, rich and dense. | Showpiece |
| [Retro](themes/retro/) | A print-era technical manual. | Balanced |
| [Luxury](themes/luxury/) | Minimal restraint as the showpiece. | Showpiece |
| [Playful](themes/playful/) | Warm, illustrated and interactive. | Balanced |

## How the themes were built

- The words come from one file, [content/manifesto.md](content/manifesto.md). Themes may restructure it and paraphrase headings, but every section and fact is present and nothing is added.
- Each theme has a brief, `themes/<id>/BRIEF.md`, written with the skill's design brief template. Briefs name an audience, a feel and an ambition; none prescribes colors, fonts or layouts.
- Each theme was built by an AI agent in its own fresh, unattended session, given only the skill at a recorded commit, its brief, the manifesto and the switcher. The skill's plan and quality gate report are kept beside each theme as `PLAN.md` and `HANDOFF.md`, and `ABOUT.md` records the commit, model, date and tokens used.
- Pages are rebuilt, not hand-edited. The only allowed hand fixes are factual errors and broken links, and each is recorded in that theme's `ABOUT.md`.

## Illustrations, not references

Each theme shows what one version of the skill did with one brief. They are not templates, and they are not design references for an agent to copy.

## The switcher

The switcher contract is in [switcher/README.md](switcher/README.md). It sits at the bottom-left of every theme, opens each theme at its top when you switch, and can only be tinted, never restyled.

## Versions

Every theme records the skill commit it was built with in its `ABOUT.md`. The skill keeps changing, so current versions may produce different results.

## License

Code is MIT licensed (see [LICENSE](LICENSE)). Fonts and images keep their own licenses, recorded in each `assets/LICENSES.md`.
