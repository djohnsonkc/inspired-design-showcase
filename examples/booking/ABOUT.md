# About this build: Booking

## Build

- Skill: inspired-design at commit `d8f4b6c` (main). Its `skills/` folder is identical to `746e322`; the later commits are documentation only.
- Model: Claude Opus 5.5 (`claude-opus-5-5`), the same for every build.
- Build date: 2026-12-10.
- How: one fresh, unattended subagent in its own scratch folder outside this repo, with nothing shared between builds. Its output was copied in unchanged.
- Usage: 154,234 tokens, 48 tool calls, about 19 minutes.
- Inputs given: the skill folder and the brief (`BRIEF.md`, without its showcase asset note).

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

- The concept is the paper repair tag a mechanic fills in: it fills in beside each step, becomes the review screen, and tears off a claim stub with the reference on confirmation.
- Prices and turnaround are visible before anything is asked, and "Not sure" is a full option.
- A labeled prototype switch forces the "slot just filled" state, which returns to the time step and keeps every other entry.
- The same brief was built twice more for the comparison. All three booking builds, including the one without the skill, chose a repair tag. See `comparisons/booking/ABOUT.md`.
