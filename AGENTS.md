# Fortify repository instructions

## Keep the knowledge vault current

For every change to Fortify's features, plan prices or limits, access rules, brand, customer journey, integrations, AI behavior, billing, deployment or operational status, update the affected Markdown note under knowledge/ **in the same change**. Correct statements made false. Add new notes to the index in knowledge/Fortify Knowledge.md. Update source links and review dates. Mark behavior as implemented, deployed, live verified, limited or proposed accurately; do not infer live status from code or a passing build.

Keep web/lib/fortify-knowledge.ts aligned with customer-facing facts when the Discord assistant should know the change. That file powers the bot's knowledge endpoint; the Obsidian vault does not automatically feed it.

Before finishing a Fortify change, review its diff against the vault and include the vault update in the same commit or pull request. A vault-only edit may update the vault without changing product code.

