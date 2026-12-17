# Fortify build training

**Purpose:** Give an AI coding agent the evidence, design judgment, engineering practices and acceptance checks it needs to build Fortify at a premium SaaS standard. This is a practical repository curriculum, not a model fine-tune. The root AGENTS.md routes coding agents here; an agent must read the relevant notes before changing code.

Research reviewed 17 December 2026. Product-specific recommendations in this folder are proposed build standards; current product facts are in [[Fortify at a glance]] and source code. If current user direction supersedes a recommendation, follow the direction and update the training. Do not silently convert an unapproved design or plan into a live feature.

## Study order

| Module | Read when | Outcome |
|---|---|---|
| [[01 - Visual reference forensic study]] | Any interface work | Understand all eight supplied references and distinguish product design from promotional staging |
| [[02 - Fortify visual system]] | Any visual change | Implement consistent semantic tokens, material, type, grids and restraint |
| [[03 - Components and app shell]] | Dashboard, navigation, forms, cards | Design reusable components with complete states and stable geometry |
| [[04 - Fortify screen blueprints]] | New features or redesigns | Create task-oriented screens with a credible hierarchy |
| [[05 - Motion responsiveness and accessibility]] | Every interactive feature | Responsive, keyboard-usable, accessible movement and overlays |
| [[06 - SaaS case studies]] | Product strategy or UI direction | Apply evidence from real teams and choose useful precedents |
| [[07 - Product strategy and SaaS economics]] | Product decisions, pricing, growth | Prioritise activation, recurring value, retention and sustainable costs |
| [[08 - Marketing website and conversion]] | Public website, onboarding, checkout | Communicate a coherent product and reduce friction |
| [[09 - Architecture and data engineering]] | Feature and infrastructure changes | Build secure, durable features in the current stack |
| [[10 - Identity billing and security]] | Access, subscriptions, credits, integrations | Protect users, isolate data and preserve entitlement integrity |
| [[11 - Halo AI and workflows]] | AI tools, agent behaviour, integrations | Produce evidence-based, inspectable, bounded actions |
| [[12 - Performance testing and releases]] | Every implementation | Prove functionality, visual quality and safe delivery |
| [[13 - AI build protocol and quality rubric]] | Every build task | Turn research into a repeatable execution and review process |
| [[14 - Practice projects and evaluation bank]] | Training and regression | Improve through judged examples and repeatable tasks |
| [[15 - Research register]] | Source verification | Locate original research and understand its limits |

## Operating hierarchy

1. Current user task and repository instructions determine scope and approved decisions.
2. Product source and verified live evidence determine existing behaviour. Training notes describe intended technique, not proof that a feature works.
3. Use approved brand assets and existing design system; resolve conflicts explicitly before large visual changes. This curriculum proposes light and dark modes with a silver accent, consistent with the user's direction. The older DESIGN.md and theme files may still describe Classic/Sci-fi.
4. Establish the user problem, successful outcome, states and data before designing.
5. Use the visual reference study and product case studies to choose principles, not to reproduce competitors' proprietary screens.
6. Use the rubric and release checklist before reporting a build as done.

## What high quality means here

Fortify should feel like a coherent business workspace: quiet, confident, operational, modern and responsive. Visual refinement comes from control of proportion, alignment, material, states and content hierarchy. Functionality is equally important: actions work, results are real, access is consistent, loading has feedback, failure is recoverable, billing is accurate, and customers understand the next step.

An AI should never propose a design just from words such as premium, futuristic or minimalist. Convert every word into decisions that can be reviewed: spacing, colour roles, surface hierarchy, typography, button importance, task flow, empty states, layout behaviour, accessibility and evidence.

## How to maintain the curriculum

- For every material implementation change, update product facts in area 1; update training when a reusable lesson or accepted design decision changes.
- Record source, date, observation, inference, proposed action and verification. A screenshot proves visible composition, not behaviour or business results.
- Keep reference observations independent of brand names; an unverified label is not proof of a commercial product.
- Capture before/after previews, contrast and viewport checks with future UI changes. Record accepted examples and rejected approaches in module 14.
- Re-check provider or framework docs against installed versions before relying on API-specific guidance.
- Keep learning material in this folder, business research in its own area when requested, and product truth in area 1. Do not feed this internal developer material to customers through Halo's public knowledge endpoint.

## First assignment

Read the visual study, visual system, screen blueprints and build protocol. Design a dashboard with real existing data and a single primary action, test at 1440, 1024, 768 and 390 CSS px, include new and returning account states, and submit the screenshots and rubric. Do not change production until the implementation is tested and the current release workflow has been followed.
