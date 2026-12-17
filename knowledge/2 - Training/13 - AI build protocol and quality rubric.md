# AI build protocol and quality rubric

Use this before every Fortify build. High quality means the intended user can complete a real task, the interface feels coherent with references, and the implementation is safe, durable and verified. The repository curriculum teaches behavior through instructions and examples; it does not change model weights.

## Step 1 — Ground

Read AGENTS.md, current task and affected product notes, DESIGN.md, training index, relevant modules and existing source. Confirm latest head, routes/component hierarchy, installed versions, existing CSS and actual data/permission contracts. Determine which facts are implemented vs live-verified vs proposed. If the user gives newer visual direction, follow it and mark stale docs. For a screenshot request, inspect the image and name the elements that make it compelling and how they transfer to Fortify. Do not assume copied font/token values.

## Step 2 — Define problem and success

Write a compact brief: who is using it, what task, where in journey, current friction (evidence), primary action, success criterion, data sources, plan/permissions, current scope, edge cases and non-goals. If insufficient information, make reversible independent progress and ask only for critical missing info. A visual adjective must map to concrete tokens/layout/interaction. A UX redesign that removes or changes functionality needs explicit reasoning.

## Step 3 — Explore structure before decorating

Sketch two or three substantially different arrangements when the solution is uncertain; choose based on clear task, information hierarchy, grouping and responsive constraints. Compare with R1–R8. Decide what is app chrome, page location, controls, content and overlays. Define design tokens and existing reusable components. Avoid adding words or badges that explain the design itself. For a component change test rest, selected, hover, focus, disabled, busy, error. For data features add empty, partial, stale, no permission, disconnected. Design failure recovery and mobile before coding.

## Step 4 — Implement through existing architecture

Use verified stack versions, no secret exposure, server authority for permissions/data, stable record IDs and safe validation. Reuse components and semantic roles; avoid page-specific overrides that fight global CSS. Implement server mutation + persistence + visible feedback together. AI outputs validated and sourced, credits charged only for accepted result. For external actions respect permissions and approval, record exact confirmation. For styling, preserve functionality and actual route paths. Do not introduce dummy buttons, fabricated stats or invented completed work.

## Step 5 — Preview and iterate

Run locally or preview with controlled fixtures and capture screenshots with actual data states. Compare before/after at 1440x900, 1280x720, 1024x768, 768x1024, 390x844, plus narrow/zoom when needed. Assess silhouette, baseline alignments, typography, contrast, localized gradients, elevation and density. Then manually use key interactions, keyboard, reduced motion, error and reload. Review measured performance and logs where relevant. Rework failures. If preview access is lacking, do not pretend a screenshot or working flow was verified; identify blocker and provide test evidence available.

## Step 6 — Score the build

A Fortify internal rubric, proposed target >= 85/100 with every hard gate passed. Score each criterion 0 (absent/fails), 1 (weak), 2 (partial), 3 (good), 4 (excellent); weighted result = sum(weight × score / 4). Use screenshot/observation/code/test evidence, not mere subjective confidence. If a category objectively not applicable, mark N/A and renormalize remaining weights, with reason; never skip an applicable safety or functionality gate.

| Category | Weight | Excellent evidence |
|---|---:|---|
| User task/functionality | 18 | real primary action, correct persistence, clear recovery, direct route works |
| Composition and hierarchy | 15 | clear dominant task, aligned shell, no redundant labels, useful reading rhythm |
| Visual craft | 15 | coherent neutral palette, selective depth, refined type/controls, clean geometry and restraint |
| Component consistency | 10 | shared semantic tokens and states, predictable navigation, no selector chaos |
| Responsive and accessibility | 12 | contrast, focus, keyboard, reflow/touch, modal semantics and both themes tested |
| Data and engineering integrity | 12 | real scoped data, validation, trustworthy billing/credits, durable state |
| Performance and reliability | 8 | stable shell, no regressions or console errors, appropriate loading/retry, measurements as relevant |
| Product value and copy | 5 | concise purpose, real evidence, clear next step, honest status |
| Verification and maintenance | 5 | appropriate tests/screenshots/source references, vault updated, deployment status explicit |

Hard gates: no broken primary action; no authorization leak; no unapproved charge/action or invalid-result charge; no fake data represented as real; no blocker for keyboard access or severe contrast/overflow on main journey; no unresolved crash or hidden overlay obstruction; no unsupported claim of live verification. For a pure docs or research task, verify links, scope and source honesty instead of scoring visual interface.

### Example scoring (illustrative, not actual Fortify)

A dashboard has coherent appearance (4), strong hierarchy (3), but fails save and clips mobile. It may have strong visual score; it fails the primary action/mobile hard gates and cannot be accepted. Fix functionality, layout and error path; re-run evidence. A high total never compensates for critical failures.

## Step 7 — Release and maintain

Follow module 12 and repo instructions. Update relevant product facts and training lessons in same change. If change affects Halo customer knowledge, update web/lib/fortify-knowledge.ts accurately. Show reviewable result: preview or screenshots with fixture, list of actual behaviors tested, known limits, release environment/commit. Give practical next actions. Do not ask for repetitive approval where existing authorization applies, but respect explicit deploy/merge constraints and consequential external actions.

## Quality anti-patterns and remediation

| Anti-pattern | Likely cause | Correction |
|---|---|---|
| Generic dark bento boxes | Skipped task/structure | open rows, one focal task, deliberate hierarchy |
| Excessive neon/blur/gradients | Confused promotional effects with live app | use localized neutral materials plus meaning-based statuses |
| Different navbar on every page | Rebuilt shell per route | shared chrome, separate view controls |
| Small unreadable labels | Treated concept crop as pixel spec | scale and contrast actual render |
| Fixed panel misplaced | containing block/viewport/stacking bug | root portal or proper anchor, test resize/zoom/keyboard |
| Dense empty decorative UI | Content invented to occupy space | show real empty path and next step |
| Preview with fake analytics | No source plan | honest fixture label or real authorized DB values, no fictitious live data |
| Pretty new tool but no save | Focused on generated answer | implement durable record and validated outcomes |
| Repeated credit debit | Missing receipt/atomic transaction | idempotent result transaction; failure and concurrency tests |
| Broad CSS patch breaks pages | competing cascade | inspect computed rules, token migration, targeted regression |
| Generic AI output | weak context, no evaluation | task schema, grounding, business scope, validate evidence |
| "Deployed" from build success | conflated status | verify environment and post-release flow |

## Review artifact template

Task / revision / data fixture / primary outcome / baseline evidence / final evidence / state coverage / accessibility & responsive / relevant tests / performance / security/billing if applicable / vault updates / score and hard gates / outstanding limits / actual release status. Keep it concise and truthful, checked against real sources.

## How to train ongoing

Keep a bank of accepted and rejected examples with screenshots, code links, reasoning and user feedback. When user says a result feels mediocre, don't simply add visual effects; isolate discrepancy (hierarchy, density, type, composition, material, interaction) and compare actual screenshot to references. Update rule only when accepted. Run practice cases from module 14 against reference output. The root instruction ensures agents consult these notes; other AI environments must read repository or receive relevant material explicitly.
