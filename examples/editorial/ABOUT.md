# About this build: Editorial

## Build

- Skill: inspired-design at commit `d8f4b6c` (main). Its `skills/` folder is identical to `746e322`; the later commits are documentation only.
- Model: Claude Opus 5.5 (`claude-opus-5-5`), the same for every build.
- Build date: 2026-12-10.
- How: one fresh, unattended subagent in its own scratch folder outside this repo, with nothing shared between builds. Its output was copied in unchanged.
- Usage: 171,394 tokens, 61 tool calls, about 14 minutes.
- Inputs given: the skill folder and the brief (`BRIEF.md`, without its showcase asset note), and the text of Thoreau's "Walking" with its license record in `assets/`.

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

## What to notice

- Reading is treated as a walk: on wide screens a path in the margin fills as you read, with seven landmarks named from the essay's own words.
- A returning reader is offered their place by paragraph, and the page says so if the browser blocks storage.
- The full essay is plain HTML, readable without JavaScript, and matched the source word for word in the build's own check.
- Ambition Quiet: the finish is in typography, states and detail, with no showpiece motion.
