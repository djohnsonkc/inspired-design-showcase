# About this build: Launch

## Build

- Skill: inspired-design at commit `d8f4b6c` (main). Its `skills/` folder is identical to `746e322`; the later commits are documentation only.
- Model: Claude Opus 5.5 (`claude-opus-5-5`), the same for every build.
- Build date: 2026-12-10.
- How: one fresh, unattended subagent in its own scratch folder outside this repo, with nothing shared between builds. Its output was copied in unchanged.
- Usage: 190,746 tokens, 71 tool calls, about 29 minutes.
- Inputs given: the skill folder and the brief (`BRIEF.md`, without its showcase asset note), and ten photos and one mood clip with their license record in `assets/` (reused from the owner's round 6 test assets).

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

- The concept is "the room going quiet": many moving lines settle into one still line under the headline, which then divides the headline from the price. With reduced motion, the line is drawn still.
- The supplied sound-wave clip illustrates noise cancelling through a three-way control, and the page says it is an illustration, not a measurement.
- The product is stated as fictional in four places, and Pre-order opens a dialog saying nothing was ordered.
- The build made WebP and smaller JPEG copies of the photos and a 720p copy of the clip, recorded in `assets/LICENSES.md`. One supplied photo is unused.
