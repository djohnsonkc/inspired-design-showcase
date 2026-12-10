# Phase 2 build plan

Executed once the accepted skill commit is given. Main branch only, no tags. Commit locally; the owner pushes.

## Inputs

- The skill folder (`skills/inspired-design/`) from a clone of the skill repo pinned to the accepted commit.
- The briefs in `briefs/`, the content file and the switcher contract.

## Build rules

- Every page is built by its own fresh, unattended subagent, with no shared context.
- Each build runs in its own scratch folder outside this repo, so this repo's AGENTS.md never loads. The folder holds only what that build is given:
  - Examples: the skill folder, the brief, and the brief's supplied assets.
  - Themes: the skill folder, the brief, `content/site-content.md` and `themes/README.md`.
  - Comparison, with skill: the skill folder and the booking brief.
  - Comparison, no skill: only the booking brief, with its first line ("Use the inspired-design skill.") and the asset plan note removed; nothing else changes.
- Builds may fetch openly licensed fonts at build time and must embed them locally. Nothing is fetched at runtime.
- Each skill build saves its plan as `PLAN.md` and its hand-off report. The output is copied into this repo unchanged.
- Every build uses the same model. Record it.

## Order

1. **Assets.** Fetch the supplied assets listed in each example brief's asset plan, record `LICENSES.md`, and check the exhibition facts against the sources. Stop and report if suitable assets cannot be found.
2. **Examples.** Six builds into `examples/<slug>/`, each with `index.html`, `BRIEF.md` (a copy of the brief), `PLAN.md`, `assets/` with `LICENSES.md`.
3. **Comparison.** Two builds of the booking brief into `comparisons/booking/no-skill/` and `comparisons/booking/with-skill/`.
4. **Themes.** Five builds: Editorial to `index.html` (assets in `themes/editorial/assets/`), the others to `themes/<id>/`. Plans and records in `themes/<id>/`.
5. **Examples index and comparison landing.** Plain, accessible, hand-written pages at `examples/index.html` and `comparisons/booking/index.html`, labeled as not skill output.

## Checks

For every page:

- Screenshots at 390 px and 1280 px, saved to `screenshots/` (for themes, `themes/<id>/screenshots/`).
- axe, with results recorded.
- No runtime network requests.

For themes:

- Every section id from `content/site-content.md` present once, with its content (a script compares section ids and list and table items).
- Keyboard check of the switcher: first control after the skip link, five names in order, current marked, section kept across a switch, remembered choice honored by the root page, works with storage blocked.
- Links to the examples index, the comparison and the skill repo.

Fails are reported, not patched by hand. A page that fails is rebuilt, or its record says what failed.

## Records

Every `ABOUT.md` records: skill commit, model, build date, the inputs given, the check results, and what to notice. `comparisons/booking/ABOUT.md` also records the differences observed between the two builds, described factually.

Commit as "Phase 2: pages built with inspired-design at <short commit>".
