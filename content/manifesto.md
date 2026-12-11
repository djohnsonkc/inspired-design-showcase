# Manifesto: the single source of every word

Every theme on this site presents this content and only this content. A theme may restructure the page, reorder sections visually and paraphrase headings to fit its concept. Every section, fact, list item, table row and command below must be present, and nothing may be added beyond what this file allows.

Each section has a fixed id. A theme uses each id exactly once, on the element that holds that section, so that `#<id>` links land on it.

Every claim here is true as of the skill at commit 21b69f7. Sources: the skill's README.md and SKILL.md at that commit, and the benchmark rounds README in the inspired-design lab.

---

## Section 1: opening

id: `opening`

- Title: Inspired Design
- Tagline: Grounded in UX. Elevated by design intelligence.
- Line: Same words. Different designer.

---

## Section 2: this theme

id: `this-theme`

A standard card. Each theme fills in the bracketed fields from its own BRIEF.md and its own plan. The labels may be paraphrased; every field must be present.

- Theme: [theme name]
- The brief: [the theme's one-paragraph brief, from the "One-paragraph brief" line of its BRIEF.md]
- Where it sits on the dimensions:
  - Visual richness: [position, from the theme's plan]
  - Motion: [position]
  - Dimensionality: [position]
  - Expression: [position]
  - Density: [position]
  - Personality: [position]
  - Interaction: [position]
- Ambition: [Quiet, Balanced or Showpiece]
- Built by the inspired-design skill at commit 21b69f7.

Each position is a few words, for example "high, layered textures" or "still". The theme writes what its plan decided, not what the brief hoped for.

---

## Section 3: manifesto

id: `manifesto`

Heading: What the skill believes

Seven principles. Each is a one-line claim and a short paragraph.

1. **Teach design judgment, not design taste.**
   Inspired Design aims for strong standards of quality and no recognizable house style. It is a design methodology for AI-assisted creation, not an aesthetic preset, and it is not tied to one AI provider.

2. **Simplicity is never lesser, and complexity is never sophistication.**
   Visual richness, motion, dimensionality, expression, information density, personality, interaction and ambition are independent dimensions. Neither end of any is better. The brief decides.

3. **A minimalist design can be a Showpiece.**
   Ambition is its own dimension. When a brief places motion at still, rich visual material such as expressive type, composition, depth or texture carries the signature moment instead. Restraint can be the centerpiece.

4. **Ambition sets craft, not scope.**
   Quiet, Balanced and Showpiece set how far craft and the signature moment go, never what gets built. The deliverable stays the one the brief names; anything beyond it is offered as a suggestion.

5. **Generic is a default nobody questioned.**
   Generic AI-looking design is not a color or a font but a choice that would have appeared whatever the product was. For every decision the skill asks: "Would I have made this same choice for a different product?" If yes, it is justified from the brief or changed.

6. **Three disciplines, and none excuses a failure in another.**
   UX foundations, design intelligence and thoughtful craftsmanship are all essential. Before hand-off the work is checked in a fixed order, foundation, then identity, then polish, and a strong result in a later group never excuses a failure in an earlier one.

7. **Honest content only.**
   Real content, or clearly labeled representative data. No invented metrics, testimonials, logos or claims. Each check is reported as Pass, Needs work or Not verified, with evidence, and the AI is instructed never to claim verification it did not perform.

---

## Section 4: how it works

id: `how-it-works`

Heading: From brief to hand-off

Intro: The process scales to the job: every step for a new product, page or flow; a short version for a component; scope preserved for a small fix; read-only for an audit.

Six steps, in this order:

1. **Context and mode.** Work from a brief. For a loose request, the AI drafts the brief, marks its guesses and confirms before large work.
2. **Design authority.** Inspect the existing project and decide how much freedom the design system allows.
3. **References.** Learn transferable principles from inspiration, never layouts, branding or copy. The AI is instructed to say when it could not see a reference.
4. **Plan, then check.** Hierarchy, flows and states first. Then one organizing concept; for new work, three directions that differ in concept, chosen on fit to the brief. Then ambition, a signature moment and theme. Any choice that would suit any product is justified or changed.
5. **Build.** Semantic structure, real content, every relevant state, accessible interaction, and existing behavior preserved.
6. **Evaluate and hand off.** Render and inspect where tools allow, fix within scope, and report what was verified.

The three ambition levels, as the skill defines them:

| Level | What it means |
| --- | --- |
| Quiet | Finish lives in states, typography and detail. The signature moment may be still. |
| Balanced | One signature moment people clearly notice, plus designed transitions for the main state changes. The default. |
| Showpiece | The signature moment is the centerpiece, where the brief supports it. Accessibility and reduced motion still apply. |

---

## Section 5: evidence

id: `evidence`

Heading: How it was tested

Intro: The skill was benchmarked in six rounds. Each round built the same briefs with different versions of the skill, and in later rounds with no skill at all, and the result decided the next change. Group A is always no skill. Decisions for rounds 1 to 5 are inferred from the commit that followed each round.

| Round | Question | Result |
| --- | --- | --- |
| 1 (2026-12-09) | How does version 1 (`8b25813`) handle three briefs: essay, plant-swap and shipments? | Added UX foundation, ambition levels, consistency and SC 1.4.11 exceptions (H to K). |
| 2 (2026-12-09) | How does K (`f196f55`) handle five briefs, including quiet and showpiece variants? | Builds converged with version 1, so concept and divergence were added to the plan, with composition and typography references (L to N). |
| 3 (2026-12-09 to 10) | Do L (`af881b8`) and N (`faad789`) produce divergent concepts, across four divergence runs and five briefs? | O (`9e52248`) tightened ambition inference, scope, divergence sources and fallbacks. |
| 4 (2026-12-10) | How does O (`9e52248`) handle plant, bike, essay-quiet and shipments, and what changes without the typography reference? | After app-like plant builds, U (`8265a70`) added presentation scope: a marketing page demonstrates the product, not its flows. |
| 5 (2026-12-10) | How do no skill, O and U compare on landing, booking, tool, small-fix and component briefs? | U was kept as main and became round 6's baseline. |
| 6 (2026-12-10) | How do no skill, U (main) and candidate V compare on six briefs: launch-supplied, launch-none, studio, platform, exhibition and operations? | Candidate V was accepted and pushed as `342a6bb`, with W folded in. |

Note: The skill is experimental: being benchmarked and refined.

---

## Section 6: eight designers

id: `eight-designers`

Heading: Same words, eight designers

Intro: Every theme on this site was built by the inspired-design skill from its own brief and this same content. Each is an illustration of one skill version on one brief, not a template.

Eight items, each a link to that theme. Paths are relative to the site root.

| Name | One-line brief | Link |
| --- | --- | --- |
| Cinematic | The manifesto unfolds as a scroll-driven story. Showpiece. | `./` (the site root) |
| Swiss | A strict grid and precise typography. Balanced. | `themes/swiss/` |
| Brutalist | Raw, loud and deliberately unpolished, but fully usable. Balanced. | `themes/brutalist/` |
| Editorial | Quiet, book-like, still and literate. Quiet. | `themes/editorial/` |
| Maximalist | Layered, rich and dense. Showpiece. | `themes/maximalist/` |
| Retro | A print-era technical manual. Balanced. | `themes/retro/` |
| Luxury | Minimal restraint as the showpiece. Showpiece. | `themes/luxury/` |
| Playful | Warm, illustrated and interactive. Balanced. | `themes/playful/` |

The current theme's item is marked as the current one.

---

## Section 7: try it

id: `try-it`

Heading: Write a brief

Intro: Pick an audience, a feel and an ambition. The page writes a short brief in the skill's template that you can paste into your AI tool. Nothing leaves this page.

A working brief composer. It runs entirely in the page, with no network requests. All three choices are required. Each is a single choice from a fixed list (radio buttons, a select or an equivalent accessible control).

### Choice 1: Audience

Label: Who is it for?

Each option sets the thing to build, the audience and their job.

| Option label | Thing | Who | Job |
| --- | --- | --- | --- |
| First-time clinic patients | a booking page | first-time clinic patients | pick a time without calling |
| Readers of a long essay | an essay page | readers of a long essay | read comfortably to the end |
| Shift leads in a warehouse | a shipments dashboard | shift leads in a warehouse | see which shipments are late first |
| Neighbors swapping plants | a plant swap site | neighbors swapping plants | offer a cutting and find one nearby |

### Choice 2: Feel

Label: How should it feel?

Options, each an "X but not Y" pair:

- Calm but not sleepy
- Bold but not loud
- Warm but not cute
- Precise but not cold
- Playful but not childish

### Choice 3: Ambition

Label: How far should it go?

| Option | Description |
| --- | --- |
| Quiet | Finish in states, typography and detail. |
| Balanced | One signature moment people clearly notice. |
| Showpiece | The signature moment is the centerpiece. |

### Output

Label: Your brief

The brief is plain text in this exact shape, with the bracketed parts filled from the choices. The feel is written in lowercase after "Personality:".

```
Use the inspired-design skill.
Build [thing] for [who] so they can [job].
Personality: [feel, lowercase].
Ambition: [ambition].
Mode: Create. Design system: none.
Done when: [write one checkable criterion].
```

Example, for First-time clinic patients, Calm but not sleepy, Balanced:

```
Use the inspired-design skill.
Build a booking page for first-time clinic patients so they can pick a time without calling.
Personality: calm but not sleepy.
Ambition: Balanced.
Mode: Create. Design system: none.
Done when: [write one checkable criterion].
```

### States

- Empty (nothing chosen): the output area shows "Pick an audience, a feel and an ambition to write your brief." The copy button is disabled.
- Partly filled: the output area shows "Still to pick:" followed by the missing choices, for example "Still to pick: a feel, an ambition." The copy button is disabled.
- Filled (all three chosen): the output area shows the brief. The copy button reads "Copy brief" and is enabled. The brief updates as soon as any choice changes.
- Copied: after a successful copy, the button reads "Copied" for about two seconds, then returns to "Copy brief". The change is announced to screen readers.
- Copy failed (clipboard not available): the page shows "Could not copy. Select the brief and copy it yourself." and selects the brief text. This is announced to screen readers.
- Reset: a "Start over" control clears all three choices and returns to the empty state.

Below the output: "For better results, fill in the full design brief template." linking to https://github.com/djohnsonkc/inspired-design-skill/blob/main/skills/inspired-design/templates/DESIGN-BRIEF.md

---

## Section 8: install

id: `install`

Heading: Install

Two routes. They are not equivalent.

### The full skill (recommended)

With the skills CLI:

```bash
npx skills add https://github.com/djohnsonkc/inspired-design-skill
```

The CLI asks which agents to install it for.

Then ask for interface work and name the skill:

```
Use the inspired-design skill. Build a booking page for first-time clinic patients so they can pick a time without calling.
```

### The condensed instructions

No skill support? Paste the condensed instructions into your tool's standing instructions instead: everything below the line in DESIGN-INSTRUCTIONS.md, into project or custom assistant instructions, a repository-level agent instructions file, or the start of a conversation. It is a condensed alternative that has not been benchmarked and may be less effective, because it lacks the reference files.

Link: https://github.com/djohnsonkc/inspired-design-skill/blob/main/docs/DESIGN-INSTRUCTIONS.md

---

## Section 9: questions

id: `questions`

Heading: Questions

1. **Is it free?**
   Yes. It is open source under the MIT License.

2. **Does it replace a designer?**
   No. It guides an AI through a design process and reports what it checked, marking each check Pass, Needs work or Not verified. Deciding whether the result is right for your people is still a human judgment.

3. **What does it cost to run?**
   More tokens than no skill. In benchmarking, full builds used about 1.5 times the tokens of the same builds with no skill. The process scales to the job, so a small fix runs a much shorter version.

4. **Which tools does it work with?**
   The full skill is verified in Claude Code. OpenAI Codex, Cursor and GitHub Copilot are experimental. Claude apps with skill upload and ChatGPT are not tested yet.

5. **Does it have a house style?**
   It aims not to. It is a methodology, not an aesthetic preset, and the brief decides each design. The eight themes on this site are the same words through eight briefs.

---

## Section 10: footer

id: `footer`

- Credits: Inspired Design is created by Dywayne Johnson (Inspired Effect, LLC) in collaboration with Claude (Anthropic) and ChatGPT (OpenAI).
- License: The skill is open source under the MIT License. This site's code is MIT licensed; fonts and images keep their own licenses.
- About this site: Every theme was built by the inspired-design skill at commit 21b69f7 from its own brief. Themes are illustrations, not references.
- Links:
  - The skill on GitHub: https://github.com/djohnsonkc/inspired-design-skill
  - This site's source: https://github.com/djohnsonkc/inspired-design-showcase
