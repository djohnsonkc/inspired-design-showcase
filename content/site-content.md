# Site content

The single source of every word the home themes show. All five themes present this content in full.

Rules for themes:

- Every section below appears in every theme, on an element with the section id given under its heading. The ids are shared across themes so the theme switcher can keep the reader's place.
- Themes may restructure, reorder within reason, and paraphrase headings to suit their concept. They must not add claims, drop sections, drop items from lists or tables, or change facts.
- Body text may be tightened for the concept, but every fact, term, list item, table row and command stays.
- Commands and code are reproduced exactly and are copyable.
- Links marked "site path" are relative to the site root; each page resolves them from its own location (from `index.html`, `examples/`; from `themes/<id>/index.html`, `../../examples/`).
- Source of truth: the inspired-design skill's README.md and SKILL.md at the skill commit recorded in each theme's ABOUT.md. If the skill's README changes, this file is updated first and the themes are rebuilt.

---

## Inspired Design

Section id: `introduction`

**Grounded in UX. Elevated by design intelligence.**

An AI design skill that combines foundational UX principles with creative direction, design judgment, and thoughtful craftsmanship to elevate digital experiences beyond the ordinary.

Built to help AI create experiences that are intuitive, distinctive, intentional, and visually compelling.

Because good design should be more than functional. It should be remarkable.

---

## What it is

Section id: `what-it-is`

Inspired Design is an open-source AI design skill from Inspired Effect, LLC. It guides AI through a deliberate design process informed by the audience, purpose, context and desired experience, rather than predefined aesthetics or fashionable patterns.

It is intended for web and application interfaces: pages, screens, flows, components, prototypes and dashboards, new or existing. Native platforms are only partly covered; web-specific checks are labeled, and the AI applies each platform's own equivalent elsewhere.

It works from a design brief, follows an existing design system when there is one, and verifies its results, reporting only what it actually checked.

Status: experimental. Being benchmarked and refined.

---

## Design philosophy

Section id: `philosophy`

> Teach design judgment, not design taste.

Inspired Design aims for strong standards of quality and no recognizable house style. It is a design methodology for AI-assisted creation, not an aesthetic preset, and it is not tied to one AI provider.

It brings together three disciplines. All three are essential, and none excuses a failure in another.

- **UX foundations.** Information hierarchy, clear navigation and wayfinding, reduced effort, progressive disclosure, complete interaction states, accessibility (WCAG 2.2 AA) and responsive layouts.
- **Design intelligence.** A concept derived from the subject, composition and rhythm, expressive typography, purposeful color, imagery, and motion with a purpose.
- **Thoughtful craftsmanship.** Fidelity to existing design systems, attention to detail, working behavior rather than its appearance, and honest reporting of what was and was not verified.

How these show depends on the product, audience and context. A remarkable enterprise application and a remarkable marketing site look very different.

It is designed to challenge generic decoration and generic minimalism equally; both are defaults nobody questioned. Familiar patterns stay when they serve people. It aims never to swap one predictable convention for another.

---

## How it works

Section id: `how-it-works`

The process scales to the job: every step for a new product, page or flow; a short version for a component; scope preserved for a small fix; read-only for an audit.

1. **Context and mode.** Work from a brief. For a loose request, the AI drafts the brief, marks its guesses and confirms before large work.
2. **Design authority.** Inspect the existing project and decide how much freedom the design system allows.
3. **References.** Learn transferable principles from inspiration, never layouts, branding or copy. The AI is instructed to say when it could not see a reference.
4. **Plan, then check.** Hierarchy, flows and states first. Then one organizing concept; for new work, three directions that differ in concept, chosen on fit to the brief. Then ambition, a signature moment and theme. Any choice that would suit any product is justified or changed.
5. **Build.** Semantic structure, real content, every relevant state, accessible interaction, and existing behavior preserved.
6. **Evaluate and hand off.** Render and inspect where tools allow, fix within scope, and report what was verified.

---

## Ambition

Section id: `ambition`

Ambition sets how far craft and the signature moment go, never what gets built. The deliverable stays the one the brief names; anything beyond it is offered as a suggestion.

| Level | What it means |
| --- | --- |
| Quiet | Finish lives in states, typography and detail. The signature moment may be still. |
| Balanced | One signature moment people clearly notice, plus designed transitions for the main state changes. The plan may omit a separate moment if it gives a reason from the brief; only at Showpiece must the brief itself waive it. The default. |
| Showpiece | The signature moment is the centerpiece, where the brief supports it. Accessibility and reduced motion still apply. |

When the brief leaves ambition blank, it is inferred only from words about stakes or scale, such as "quiet" or "launch", never from personality words, and the inference is stated.

---

## Design modes

Section id: `modes`

| Mode | Purpose |
| --- | --- |
| Create | A new surface with no existing visual language to follow. |
| Extend | Add to an existing product or design system. |
| Refine | Improve something that exists without changing what it does. |
| Audit | Review and report, without editing unless asked. |

---

## Design systems

Section id: `design-systems`

Good design does not always mean something new. Inside an established product, consistency and familiarity are often worth more than a new direction.

| Policy | Approach |
| --- | --- |
| Strict | Approved components and semantic tokens only; gaps are reported, not papered over. The default for an established system. |
| Controlled extension | Follow the system and propose justified, labeled additions. |
| Creative freedom | Define a coherent visual language for this audience and task, as reusable tokens. The default for new work. |

Product requirements, accessibility and design system constraints outrank aesthetic preferences.

---

## Quality and verification

Section id: `quality`

Before hand-off, the skill directs the AI to check its work in a fixed order, and a later group never excuses a failure in an earlier one:

1. **Foundation:** purpose, hierarchy, composition, affordance, workflow, accessibility, responsiveness, content and engineering.
2. **Identity:** design system fidelity and distinctiveness.
3. **Polish:** craft.

Where tools allow, it renders the real interface at the widths and themes that matter and checks functional behavior, interaction and accessibility, such as keyboard use, focus and every relevant state, not only the visuals. Each check is reported as Pass, Needs work or Not verified, with evidence; the AI is instructed never to claim verification it did not perform, and not to treat code that compiles as finished.

---

## Installation

Section id: `installation`

There are two integration methods, and they are not equivalent. Main always holds the latest benchmarked version.

- **The full skill** (recommended): the complete process, plus reference files loaded on demand for composition, typography, motion and interaction, art direction and assets, craft, system fidelity, common defaults and the quality gate.
- **The condensed instructions:** one file to paste into any tool's standing instructions. It is a condensed alternative that has not been benchmarked and may be less effective, because it lacks the reference files.

### Full skill with the skills CLI

```bash
npx skills add https://github.com/djohnsonkc/inspired-design-skill
```

The CLI asks which agents to install it for.

### Full skill, manual copy

Copy it into your agent's skills folder. These examples use Claude Code's location; check your platform's documentation for its own.

macOS and Linux:

```bash
git clone https://github.com/djohnsonkc/inspired-design-skill
mkdir -p ~/.claude/skills
cp -r inspired-design-skill/skills/inspired-design ~/.claude/skills/
```

Windows (PowerShell):

```powershell
git clone https://github.com/djohnsonkc/inspired-design-skill
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse inspired-design-skill\skills\inspired-design "$HOME\.claude\skills\"
```

For AI apps that accept skill uploads, a release zip is planned but not yet published.

### Condensed instructions

Paste everything below the line in [DESIGN-INSTRUCTIONS.md](https://github.com/djohnsonkc/inspired-design-skill/blob/main/docs/DESIGN-INSTRUCTIONS.md) into project or custom assistant instructions, a repository-level agent instructions file, or the start of a conversation.

### Using it

Ask for interface work and name the skill:

```
Use the inspired-design skill. Build a booking page for first-time clinic patients so they can pick a time without calling.
```

For better results, fill in [the design brief template](https://github.com/djohnsonkc/inspired-design-skill/blob/main/skills/inspired-design/templates/DESIGN-BRIEF.md).

---

## Compatibility

Section id: `compatibility`

| Platform | Method | Status |
| --- | --- | --- |
| Claude Code | Full skill | Verified |
| Claude apps with skill upload | Full skill | Not tested |
| OpenAI Codex | Full skill (skills CLI) or condensed instructions | Experimental |
| ChatGPT | Condensed instructions | Not tested |
| Cursor | Full skill (skills CLI) or condensed instructions | Experimental |
| GitHub Copilot | Full skill (skills CLI) or condensed instructions | Experimental |

**Verified:** installation and representative behavior tested. **Experimental:** an integration method exists but is not sufficiently validated. **Not tested:** no testing yet. A status changes only with evidence from the skill project's own testing.

---

## Examples

Section id: `examples`

Each example was built by the skill from its own brief, on a fictional brand. Each one publishes the brief it was built from and the plan the skill produced.

- **Operations** (site path `examples/operations/`): a control-room console for a regional power grid, where restraint serves operators under pressure.
- **Editorial** (site path `examples/editorial/`): a reading page for a long public-domain essay.
- **Launch** (site path `examples/launch/`): a launch page for premium wireless headphones, built around supplied photos.
- **Exhibition** (site path `examples/exhibition/`): an online exhibition on the history of mapmaking, using public-domain maps.
- **Booking** (site path `examples/booking/`): a booking flow for a small bike repair shop.
- **Platform** (site path `examples/platform/`): a homepage that explains how a data platform's parts connect, through interactive visuals.

**With and without the skill** (site path `comparisons/booking/`): the booking brief built twice, once with no skill and once with the skill.

All examples: [examples index](site path `examples/`).

---

## About these themes

Section id: `about-these-themes`

This page comes in five themes: Editorial, Systems, Studio, Launch and Exhibit. Each theme is the same content, built by the skill from a different brief written for a different audience. One methodology, no house style.

- **Editorial:** for design leads.
- **Systems:** for engineers.
- **Studio:** for founders and product teams.
- **Launch:** for a first impression.
- **Exhibit:** for the curious.

The briefs are published in the showcase repository under `briefs/themes/`.

---

## Credits and links

Section id: `credits`

Created by Dywayne Johnson (Inspired Effect, LLC) in collaboration with Claude (Anthropic) and ChatGPT (OpenAI). It draws on established UX principles and public design resources listed in [SOURCES.md](https://github.com/djohnsonkc/inspired-design-skill/blob/main/docs/SOURCES.md), used as references for learning, not templates to reproduce.

The skill is open source under the [MIT License](https://github.com/djohnsonkc/inspired-design-skill/blob/main/LICENSE).

Links:

- [The skill repository](https://github.com/djohnsonkc/inspired-design-skill)
- [This showcase's repository](https://github.com/djohnsonkc/inspired-design-showcase)
- [Examples index](site path `examples/`)
- [With and without the skill](site path `comparisons/booking/`)
