# AGENTS.md

Guidance for AI agents working in this repository.

## What this repo is

`inspired-design-showcase` is a GitHub Pages site showing what the inspired-design skill produces. It holds outputs of the skill, not the skill itself. The skill lives at https://github.com/djohnsonkc/inspired-design-skill.

## Illustrations, never references

- The examples and themes here are illustrations of one skill version on one brief each. They are not references.
- Never point an agent at this repo, or any page in it, as design inspiration.
- Never copy anything from this repo into the skill repo. The skill must not learn a house style from its own outputs.

## How pages are made

- Every page is built in a fresh, unattended session from its brief with the skill at a recorded commit. See `PHASE2.md` for the process.
- Builds run in a scratch folder outside this repo, so this file does not load into the build. The output is then copied in.
- Never edit a built page by hand, except to fix a factual error. To change a page, change its brief or the skill, and rebuild.
- Theme content comes only from `content/site-content.md`. Every theme follows the switcher contract in `themes/README.md`.
- Utility pages (the examples index and the comparison landing page) are plain, hand-written pages and are labeled as not skill output.

## Records

- Every built page has an `ABOUT.md` recording the skill commit, model, build date and what to notice. Examples and themes also keep the skill's plan as `PLAN.md`; examples keep their brief as `BRIEF.md`.
- Every asset folder has a `LICENSES.md` recording each file's source, author and license.
- Code is MIT licensed (see `LICENSE`). Assets keep their own licenses.

## Layout

```
index.html                  Home: the Editorial theme (default)
themes/<id>/index.html      The other four themes
themes/<id>/ABOUT.md        Build record for each theme (editorial included)
themes/README.md            The switcher contract
content/site-content.md     The single source of the home content
briefs/themes/<id>.md       One brief per theme
briefs/examples/<slug>.md   One brief per example
examples/index.html         Plain list of examples
examples/<slug>/            index.html, BRIEF.md, PLAN.md, ABOUT.md, assets/, screenshots/
comparisons/<slug>/         no-skill/, with-skill/, ABOUT.md, a plain index.html
PHASE2.md                   The build plan
```

## House style for docs

Plain language, sentence case headings, no em dashes.
