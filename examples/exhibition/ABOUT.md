# About this build: Exhibition

## Build

- Skill: inspired-design at commit `d8f4b6c` (main). Its `skills/` folder is identical to `746e322`; the later commits are documentation only.
- Model: Claude Opus 5.5 (`claude-opus-5-5`), the same for every build.
- Build date: 2026-12-10.
- How: one fresh, unattended subagent in its own scratch folder outside this repo, with nothing shared between builds. Its output was copied in unchanged.
- Usage: 248,052 tokens, 101 tool calls, about 25 minutes.
- Inputs given: the skill folder and the brief (`BRIEF.md`, without its showcase asset note), and eighteen public-domain map scans with their license record in `assets/` (reused from the owner's round 6 test assets).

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

- The concept is the loupe: every map is shown whole and through a round close-up at the scan's own resolution, with a ring marking where the close-up sits.
- The page opens close up on the Hereford Mappa Mundi and pulls back to the whole map as you scroll; with reduced motion or no JavaScript it is a still.
- A full-screen viewer zooms and pans by mouse, touch and keyboard, and each map can be linked directly.
- This is the largest folder on the site (about 35 MB): the build added WebP copies, and transparent cut-outs of two scans, alongside the supplied JPEGs.
