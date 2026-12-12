# AGENTS.md

Guidance for AI agents working in this repository.

## What this repo is

`inspired-design-showcase` is a GitHub Pages site in the spirit of a design "zen garden": one body of content, presented in eight complete theme designs, with one theme switcher shared by all of them. Every theme is built by the inspired-design skill (https://github.com/djohnsonkc/inspired-design-skill) from its own brief, at a recorded commit.

This repo holds outputs of the skill, not the skill itself.

## Themes are illustrations, never references

- Each theme shows what one skill version did with one brief. It is not a reference or a template.
- Never point an agent at this repo, or any page in it, as design inspiration.
- Never copy anything from this repo into the skill repo. The skill must not learn a house style from its own outputs.

## Pages are rebuilt, not hand-edited

- Each theme is built by a fresh, unattended agent in its own scratch folder outside this repo, given only the skill, the theme's `BRIEF.md`, `content/manifesto.md` and the `switcher/` files. The result is then copied in.
- Never edit a built page by hand, except to fix a factual error or a broken link, and record any such fix in the theme's `ABOUT.md`.
- To change a page, change its brief, the manifesto or the skill, and rebuild it.

## The content

- `content/manifesto.md` is the single source of every word on every theme. Each section has a fixed id.
- Themes may restructure, reorder visually and paraphrase headings. Every section, fact, list item, table row and command must be present, and nothing may be added.
- Every claim must be true. No testimonials and no invented numbers.

## The switcher

- `switcher/README.md` is the contract. Every theme includes `switcher/switcher.js` and `switcher/switcher.css` unchanged.
- Themes may tint it only through `--switcher-bg`, `--switcher-text` and `--switcher-accent`.

## Demos

- `demos/<id>/` holds standalone projects built with the skill, outside the zen garden. Each is self-contained, with its own README, content and assets.
- Demos do not use the manifesto or the switcher, and the theme rules above do not apply to them.
- The same rule holds: demos are illustrations, never references for the skill.

## Records

- Each theme folder `themes/<id>/` holds `BRIEF.md`, `PLAN.md` (the skill's plan), `HANDOFF.md` (the skill's quality gate report) and `ABOUT.md` (skill commit, model, build date, tokens used, and any recorded fixes).
- Every asset folder has a `LICENSES.md`.
- Code is MIT licensed (see `LICENSE`). Assets keep their own licenses.

## Layout

```
index.html                    The cinematic theme (the default, at the site root)
themes/cinematic/             Records and assets for the root page
themes/<id>/index.html        The other seven themes
themes/<id>/BRIEF.md          Each theme's brief
content/manifesto.md          The single source of every word
switcher/                     The shared switcher and its contract
switcher/thumbs/              First-screen thumbnails used by the switcher
demos/<id>/                   Standalone demos built with the skill
```

## House style for docs

Plain language, sentence case headings, no em dashes.
