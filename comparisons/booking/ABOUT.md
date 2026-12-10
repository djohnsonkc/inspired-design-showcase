# About this comparison: booking, with and without the skill

The booking brief (`BRIEF.md`, the same brief as `examples/booking/`) built twice, in separate fresh sessions.

## Builds

| | Without the skill (`no-skill/`) | With the skill (`with-skill/`) |
| --- | --- | --- |
| Inputs | The brief only, without its first line, "Use the inspired-design skill." (`no-skill/BRIEF-AS-GIVEN.md`) and without its showcase asset note | The skill folder and the brief, without its showcase asset note |
| Skill | None | inspired-design at `d8f4b6c` (`skills/` identical to `746e322`) |
| Model | Claude Opus 5.5 (`claude-opus-5-5`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Build date | 2026-12-10 | 2026-12-10 |
| Usage | 105,233 tokens, 32 tool calls, about 16 minutes | 174,279 tokens, 51 tool calls, about 18 minutes |
| Records | `HANDOFF.md` | `PLAN.md`, `HANDOFF.md` |

How they ran: each was one fresh, unattended subagent in its own scratch folder outside this repo, with nothing shared. Outputs were copied in unchanged, except that the no-skill build's own screenshots folder was left out. The with-skill build is a rerun: its first launch was stopped by an API safeguard before writing anything, because of how the prompt asked for the plan; the no-skill prompt asked for no plan and ran first time. Both ran as subagents inside one Claude Code session, so session-level context may have been visible to them. Not verified.

## Checks (run after copying in)

Playwright with Chromium, served locally. Screenshots are in each build's `screenshots/`.

| Check | Without the skill | With the skill |
| --- | --- | --- |
| axe (WCAG 2.0, 2.1, 2.2 A and AA), 390 and 1280 px | 0 violations | 0 violations |
| Horizontal overflow, 390 and 1280 px | None | None |
| Network requests outside the site | None | None |
| Script errors | None | None |

## Differences observed

Described from the rendered pages, the code and each build's hand-off. These are observations from one run of each, not a benchmark.

The same:
- Both chose the same concept: a manila repair tag beside the form that fills in as you book. The booking example built with the skill (`examples/booking/`) chose it too. On this brief, the skill did not change the organizing idea.
- Both use four steps (service, drop-off, details, review), a step indicator, a dashed "Not sure" option marked free, a dark header with the address and hours, a labeled prototype switch for the "slot just filled" state, the brief's error text word for word, and a sticky bottom bar on phones.
- Both pass the same automated checks with no violations.

Different:
- **Service list.** Without the skill: a two-column grid of cards, each with a symptom line the build wrote ("Tire is flat, or keeps going soft.") and a turnaround label. With the skill: a single column of rows, price and turnaround aligned on the right, using only the brief's own descriptions.
- **Copy beyond the brief.** Without the skill, the build added its own shop voice: a "From the bench" note on each step and symptom lines on each service. With the skill, the page stays closer to the brief's text.
- **Hours format.** Without the skill: the brief's "8:00 to 18:00". With the skill: rewritten as "8:00 AM to 6:00 PM".
- **The tag.** Without the skill: the tag shows only what has been chosen. With the skill: the tag shows every field to come as blank lines from the start, and a "BOOKED" stamp with the reference on confirmation is the planned signature moment.
- **Planning record.** With the skill, `PLAN.md` records three concepts (repair tag chosen, a counter conversation as runner-up, a pegboard), the ambition, and the checks against defaults. Without the skill there is no plan.
- **Typefaces.** Without the skill: Bricolage Grotesque and Figtree; its hand-off says it replaced Atkinson Hyperlegible because its slashed zeros made times like 8:00 hard to read. With the skill: Atkinson Hyperlegible and Barlow Condensed, and the slashed zeros show in the header hours.
- **Cost.** The skill build used about 66 percent more tokens and 59 percent more tool calls.

## What to notice

- On a familiar task like this one, a strong model without the skill already produced an accessible, well-structured flow with the same concept. The skill's visible effect here is in restraint and traceability (fewer invented words, a recorded plan and alternatives) more than in the concept or the look.
- The no-skill build caught one detail the skill build did not (the slashed zeros in times), and the skill build changed a fact's format (the hours).
- One run of each cannot separate the skill's effect from run-to-run variation.
