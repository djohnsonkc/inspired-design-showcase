# Inspired Design: hand-off and evaluation

Skill version: `inspired-design-skill` main at commit `21b69f7` (2026-12-11), read in full (README, AGENTS.md, SKILL.md, all nine references, the brief template). The skill repository was cloned to a scratch folder and not modified.

---

## Part 1. Quality gate (the skill's own report format)

Rendering was done in headless Chromium 160 (Playwright) at 320, 390, 640, 768, 980, 1280 and 1440 px, with and without reduced motion, and with web fonts blocked.

| Dimension | Status | Evidence |
|---|---|---|
| Purpose | Pass | Headline, product and "Try the phone" visible above the fold at 1440, 768 and 390 (screenshots). The demo heading precedes the phone at narrow widths. |
| Hierarchy | Pass | Squint order at 1440: headline, phone, primary CTA. In the phone UI: tiles, then All Apps; in sheets: content, then the single bottom action. |
| Composition | Pass | Narrow widths recomposed, not shrunk: the sticky stage becomes per-passage phones and the demo drops its bezel. Minor sameness: "heading left, lede right" intro repeats in two sections. |
| Affordance | Pass | Every tile, card, row and action is a real `<button>`. Illustrations are `inert` with `role="img"` and a text description, so nothing illustrative is focusable or clickable. |
| Workflow | Pass | 52 scripted checks pass: default tabs, Recent clears the missed-call count, a thread clears only its own count, search by name, nickname and number, no-results state, keypad (empty hint, format, delete), simulated call (calling, timer, mute, end, adds to Recent), drafts preserved, New message creates a thread, camera photo, video, flip and last photo, stub sheets for unbuilt places, Escape and Back, focus return to the originating tile, badge changes cause no tile shift, demo reset. |
| Accessibility | Pass, with one item Needs work | axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice, label-in-name rule enabled): 0 violations at 1440 and 390, on the page and with each demo sheet open. Keyboard pass: logical tab order, visible focus, roving radio for Photo/Video, arrow-key tabs. Reduced motion verified with the preference on: the settle scene becomes a static before and after; sheets crossfade. **Needs work:** with text-only enlargement at 200%, the marketing page reflows correctly but text inside the fixed-size demo phone is capped at 150% to stay usable; page zoom enlarges the whole device. Screen reader: **Not verified**. |
| Responsiveness | Pass | No horizontal overflow at any tested width. Breakpoints are in `em`, so larger browser text collapses the nav like a narrow screen. |
| Content | Pass | No metrics, testimonials, prices or availability. Example owners labeled as invented. Concept disclosure in a top notice, in the demo copy and in the footer. Unbuilt places say so. Unverified facts listed in CREDITS.md. |
| Engineering | Pass | No build step, no dependencies, no console errors. **Performance: Not verified** (no throttled-profile measurement). |
| System fidelity | Not applicable | Creative freedom; the language is expressed as tokens in `css/tokens.css`. |
| Distinctiveness | Pass, with reservations | The signature scene, the wayfinding colors and the lit-windows mark come from the concept. The 3D tilted-phone hero and sticky-phone scroll story remain well-worn product-marketing conventions (see Part 2, question 6). |
| Craft | Pass | One icon family, curly quotes, tabular numerals for times, balanced headline wrapping, consistent motion roles. |

**Verified:** rendered at the widths above; reduced motion; fonts blocked (fallback keeps the display face's weight); keyboard; axe; the 52 functional checks; hero entrance frames captured mid-animation; settle scene captured at six scroll positions.

**Not verified:** screen readers; Safari, Firefox and real mobile browsers; physical touch; a real browser text-size setting (simulated by doubling the root font size); performance on a throttled profile.

**Bugs the gate caught and fixed:** a CSS reset whose specificity silently stripped tile surfaces and button type sizes; focus falling to `<body>` when a view replaced the focused element; a crash when listing a new, empty conversation; sub-minimum contrast on decorative badges; content outside landmarks; px breakpoints that broke the header at large text sizes; a display fallback that lost the headline's weight; the demo phone landing below the fold from its own CTA.

**Assumptions:** no flash control on the camera (the revised scope says no unnecessary controls); demo state is not persisted (revised scope says no unnecessary infrastructure); the owner of the demo phone is left ambiguous so the PDF's sample data (Mom, Dad, Sarah, James) could be used as given.

**Suggestions beyond the deliverable:** real photography (see below); the Photos, Navigation and Favorites sheets; the lock and incoming-call states from the PDF; a theme for the phone UI in dark mode.

**Photography.** Fetching stock photography was blocked by this session's permission policy, so, as the skill instructs, the page uses one labeled placeholder describing subject, light and both crops. Supplying or approving openly licensed photography is the single biggest improvement available.

---

## Part 2. Evaluation of the skill

### 1. How the skill influenced the design decisions

The skill shaped the **process** more than the **look**, which is what it claims to do.

Directly from the skill:
- **A plan before code, with three directions.** Step 4 forced a written concept, three genuinely different directions, a recorded runner-up and a reason (`docs/design-plan.md`). The chosen concept, "Everything has its place", then became a test for every later decision.
- **One concept traced through every avenue.** The instruction to state how the concept shows in composition, typography, color, imagery, content and behavior produced the wayfinding colors (each place owns one color everywhere), the phone that holds still while the story scrolls, and the brand mark of six fixed squares.
- **The cinematic commitment.** The rule that an explicit "cinematic" request commits to a real choreographed sequence ("a fade-in or a hover effect does not meet it") is why the settle scene exists rather than a set of reveals.
- **Scroll storytelling guardrails.** "Content is readable at every scroll position", "never hijack", "long sequences can be skipped" and "scroll stories become readable static sequences" produced the threshold-switched copy (never half-faded), the Skip ahead link and the reduced-motion before and after.
- **The tells list.** It steered me off fade-up-on-every-section, eyebrow labels, highlighted headline words, gradient blobs and cream-and-serif, and made me write reasons for the patterns I kept (three equal columns for parity; the sign icons as color keys).
- **Sourcing and fact discipline.** Labeled placeholders instead of weak illustration; no invented testimonials or numbers; example owners labeled; unverified facts recorded.
- **The quality gate.** "Judge the image, not the code" and the requirement to run an accessibility checker with label-in-name enabled caught eight real defects (listed above). Without the gate this would have shipped with tiles that had no surface and focus that vanished.
- **Font sourcing.** Self-hosting, metric fallbacks, and the instruction to render with fonts unavailable caught the fallback weight problem.

Made independently (the skill neither suggested nor constrained these beyond "derive from the subject"):
- The dusk and porch-light color story, the specific palette and the choice of Bricolage Grotesque.
- Atkinson Hyperlegible Next for the phone UI (prompted by the skill's "choose type for this project", but the choice came from knowing the face).
- The noise content of the settle scene, the lit-windows closing, the "Same six places, different people" section and the "Things to try" checklist.
- Architecture: one phone component drives every illustration and the demo, so they cannot drift apart.
- Honest stub sheets for unbuilt places (motivated by the Floor rule against buttons that go nowhere, but the pattern is mine).

### 2. Most influential instructions and resources

1. **SKILL.md step 4** (concept, divergence, ambition, signature moment, "Would I have made this same choice for a different product?").
2. **references/motion-and-interaction.md**, especially "When the brief asks for cinematic or immersive" and "Scroll storytelling".
3. **references/tells.md**, the most immediately actionable file.
4. **references/quality-gate.md** with **craft-rules.md** (overlay focus, label in name, target size, reflow).
5. **references/art-direction-and-assets.md**, the sourcing order and the placeholder instruction, which decided how to handle missing photography.
6. **references/typography.md**, font sourcing and the warning about reusing the same families.

Less influential: **aesthetic-range.md** (only "Luxury and premium: confidence comes from precision, not from hiding" registered); **composition.md** (useful as verification prompts, such as "blur the render" and "compare narrow, medium and wide", less as generative guidance); **system-fidelity.md** (not applicable).

### 3. How the skill accommodated the two contrasting directions

Partly well, partly by interpretation.

- **What worked:** "Name each surface; each gets its own job, density and acceptance criteria", plus the dimensions list ("neither end of any is better: simplicity is never lesser"), gave me the vocabulary to place the marketing site at Showpiece and the phone UI at Quiet, and to defend the phone's plainness as a decision rather than a lack of effort.
- **What needed interpretation:** ambition, the signature moment and the motion language are written in the singular, per brief. The skill doesn't say whether two ambitions can coexist in one deliverable. Nor does it cover the case here, where one surface (the product UI) is displayed *inside* another (the marketing page). I decided the phone keeps its own Functional motion language even when it appears inside a cinematic scene, and that the marketing page's choreography happens *around* the device, never inside it. That rule held up well, but it was mine.

### 4. Where the guidance was particularly effective

- The tells list: concrete, tiered and honest that any Reflex item can be right with a reason.
- The cinematic rule, which prevents the common failure of answering "cinematic" with a fade.
- Fact discipline and the placeholder rule, which made the honest choice the obvious one.
- "Compilation alone is not completion" and the Pass / Needs work / Not verified format, which kept the hand-off honest and found real bugs.
- Small, specific craft requirements (label in name, overlay focus return, reflow at 320 px) that translate directly into checks.

### 5. Where guidance was missing or required independent interpretation

- **Brand identity.** The request delegated logo, wordmark and brand expression to the skill; the skill has no guidance on deriving a mark or wordmark. The six-squares mark came from the concept, but without method.
- **Product UI shown inside marketing.** No guidance on device mockups: whether illustrations should be the real component, how to make them inert with a text alternative, how to scale UI inside a frame, or how text resize applies inside a fixed device. All of this was invented here, and the 150% cap is a compromise the skill gives no help with.
- **Audiences beyond WCAG AA.** The brief template asks for "accessibility needs beyond WCAG 2.2 AA", but the references offer no heuristics for older adults or low vision (body size, target size above 44 px, gesture avoidance, motion sensitivity). I raised the page's body text to 19 px and the phone's targets to 48 px or more from general knowledge.
- **Missing key assets.** The skill says what to do when photography is unavailable (label a placeholder) but not how to keep a premium page premium without it. The placeholder is the weakest element on the page.
- **Multi-surface ambition** (see question 3).
- **Unattended runs.** Step 1 says to confirm the brief and directions before large work when the person is present. With a complete written brief and no live exchange, it was unclear whether to stop; I proceeded and recorded the choice, as the skill allows for unattended work.
- **Performance budgets** must be stated, but the skill offers no lightweight way to measure them, so performance stayed Not verified.

### 6. Generic tendencies that persisted

Candidly:
- **The hero is the most conventional part.** A large headline on the left and a three-quarter 3D phone on the right is the default answer for a phone launch. Asked "would I have made this for a different product?", the honest answer is yes. The dusk-blue device, porch-yellow CTA and staged entrance make it this brand, but the composition is still the expected one.
- **Sticky-phone scroll storytelling** is a well-worn product-marketing pattern. It is justified here (the phone that never moves *is* the promise), but the tells list has no entry for it, so nothing forced a harder look.
- **Large condensed grotesk display type** is a current fashion. I chose it for reasons (confident, signage-like, friendly ink traps), but fashion and reason coincide here, and the skill can't tell them apart.
- **Repeated section intros** (heading left, lede right) in two sections; a small rhythm sameness.
- I cannot judge whether this run shows a house style across projects; that needs the multi-run benchmarking the repository describes.

### 7. Suggested improvements to the skill

1. **Multi-surface deliverables.** State that ambition, signature moment and motion language are set per surface, and add guidance for one surface embedded in another (product UI inside marketing): the embedded surface keeps its own language.
2. **Product presentation guidance** (in art direction or craft rules): prefer the real component over a drawn mockup; make illustrations inert with a text alternative; handle text scaling inside fixed frames; keep illustrations and the live product in sync.
3. **Brand identity method.** A short section on deriving a mark or wordmark from the concept, with checks for scalability, favicon use and distinctiveness.
4. **Marketing-specific Reflex tells**, for example "three-quarter floating device in the hero", "sticky device with scrolling feature list" and "device on a gradient pedestal". Today the Structure tells are mostly generic layout.
5. **Audience heuristics beyond AA**, for when the brief names older adults, children or low vision, written as decisions rather than values.
6. **A missing-asset strategy:** when the brief's key asset class is unavailable, shift the protagonist (product, type or color) and keep placeholders from dominating the composition.
7. **Unattended mode wording.** Make explicit that a complete written brief counts as confirmation, so the agent proceeds and records the directions.
8. **Text resize guidance:** distinguish browser zoom from text-only enlargement, and recommend relative units for breakpoints. This would have prevented one of the bugs found here.

---

## Addendum: typography review (round 2)

An outside review argued that the condensed, heavy headline reads editorial rather than warm. Comparisons are in `docs/type-comparison/`: the same hero and headline, only the headline face changed, each face as large as it can be while "Keep it consistent." fits the column.

**The critique is fair, and the skill didn't catch it.** typography.md's personality check is "compare the key text in a default face; if nothing is lost, the face does no work." That tests whether a face is *distinctive*, not whether it *fits*. The condensed cut passed easily because it does plenty of work, just not the work the brief asked for ("desirable but not flashy", "warm but not cute", an audience with reduced near vision). Combined with the tells that push away from "one default sans", the skill's pressure on type runs toward distinctiveness, with nothing equivalent pulling toward audience fit or emotional intent.

**Suggested skill changes:**
1. In typography.md, add a fit check beside the distinctiveness check: set the top two or three candidates in the real composition and judge each against the brief's "X but not Y" pairs and the audience's reading needs.
2. Flag condensed, very heavy or tightly tracked display type as a legibility tradeoff when the brief names older or low-vision readers.
3. Note that avoiding a habitual face is not the same as choosing a fitting one; a familiar face can be the right answer.
