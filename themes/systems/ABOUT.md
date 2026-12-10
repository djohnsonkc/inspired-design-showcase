# About this build: Systems theme

## Build

- Skill: inspired-design at commit `d8f4b6c` (main). Its `skills/` folder is identical to `746e322`; the later commits are documentation only.
- Model: Claude Opus 5.5 (`claude-opus-5-5`), the same for every build.
- Build date: 2026-12-10.
- How: one fresh, unattended subagent in its own scratch folder outside this repo, with nothing shared between builds. Its output was copied in unchanged.
- Usage: 174,617 tokens, 59 tool calls, about 17 minutes.
- Inputs given: the skill folder, the brief from `briefs/themes/`, `content/site-content.md` and `themes/README.md` (the switcher contract).

Notes on the run:
- A first launch of this build was stopped by an API safeguard before it wrote anything (the prompt asked for the plan "as you made it"). It was rerun from a clean folder with the plan requested as a written document (the skill's step 4). Nothing from the first attempt was kept.
- The builds ran as subagents inside one Claude Code session. Each was told to stay in its own folder and was given only the inputs above, but session-level context (such as this repo's AGENTS.md) may have been visible to it. Not verified.

## Checks (run after copying in)

Playwright with Chromium, served locally under the site path. Screenshots are in `screenshots/` (`390.png`, `1280.png`, full page).

| Check | 390 px | 1280 px |
| --- | --- | --- |
| axe (WCAG 2.0, 2.1, 2.2 A and AA) | 0 violations | 0 violations |
| Horizontal overflow | None | None |
| Network requests outside the site | None | None |
| Failed requests | None | None |
| Script errors | None | None |

The build's own hand-off report (`HANDOFF.md`) lists what it verified and what it did not. Screen readers, Safari, Firefox and real devices were not tested by the build or by these checks.

Theme checks, against `content/site-content.md` and `themes/README.md`:

| Check | Result |
| --- | --- |
| All 13 section ids present once | Pass |
| Every list item, table cell and command present | Pass |
| Links to the examples index, the comparison and the skill repo | Pass |
| Skip link first, switcher next | Pass |
| Five names in order, current marked with `aria-current` | Pass |
| Switcher reachable and operable by keyboard | Pass |
| Arriving stores this theme; switching stores the new one | Pass |
| Switching works with storage blocked | Pass |
| Root page does not redirect when another theme is stored | Not applicable |
| Section kept when switching by pointer, scrolled to Quality | Pass |
| Section kept when switching by keyboard, going back from Quality | Pass |

The keyboard result depends on the contract as much as the build: the switcher is first in reading order, so reaching it by keyboard passes back through earlier content, which can scroll the page before the section is read.

## What to notice

- The process is drawn as a pipeline: a sticky rail of six numbered stages, with modes, design systems, ambition and quality branching off the stage that uses them. Those sections were reordered to follow the stages.
- The recommended install command and its Copy button are on the first screen.
- Compatibility statuses use a word and a shape, and the same shapes mark Pass, Needs work and Not verified.
- The only theme that kept the reader's section on both the pointer and the keyboard path.
