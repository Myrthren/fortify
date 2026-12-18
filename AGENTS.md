# Fortify repository instructions

## Keep the knowledge vault current

For every change to Fortify's features, plan prices or limits, access rules, brand, customer journey, integrations, AI behavior, billing, deployment or operational status, update the affected Markdown note under knowledge/ **in the same change**. Correct statements made false. Add new notes to the index in knowledge/Fortify Knowledge.md. Update source links and review dates. Mark behavior as implemented, deployed, live verified, limited or proposed accurately; do not infer live status from code or a passing build.

Keep web/lib/fortify-knowledge.ts aligned with customer-facing facts when the Discord assistant should know the change. That file powers the bot's knowledge endpoint; the Obsidian vault does not automatically feed it.

Before finishing a Fortify change, review its diff against the vault and include the vault update in the same commit or pull request. A vault-only edit may update the vault without changing product code.

## Read the build training before implementation

Before designing, changing or reviewing Fortify's application, read knowledge/2 - Training/00 - Training curriculum.md and the relevant modules. Use 01 - Visual reference forensic study, 02 - Fortify visual system, 03 - Components and app shell, 04 - Fortify screen blueprints, 05 - Motion responsiveness and accessibility for visual work; use 09–12 for engineering, security, AI and release decisions. Apply 13 - AI build protocol and quality rubric before claiming completion. Use the training as build guidance, not a declaration of live product behavior or permission to change pricing, functionality or deploy without the authorization implied by the task. Prefer actual source and accepted design decisions when the curriculum conflicts with the latest verified facts. Do not reproduce proprietary reference interfaces. Record meaningful new lessons and accepted evidence in the training folder with the affected product note.
