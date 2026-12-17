# Using the current workspace

This is a product-use guide based on implemented routes. Availability still depends on the member's tier, saved data and configured external services.

## A practical first session

1. Sign in with Discord and open `/dashboard`. The dashboard highlights actual saved work and due follow-ups; a new account should see starting actions rather than invented progress.
2. If on a paid plan, use `/dashboard/setup` to save the business identity, offer, audience, demand channels, 90-day outcome and current constraint. Pro can save one business, Elite five and Apex unlimited. The active paid business informs Advisor and AI chat.
3. Open `/dashboard/pipeline` and save a prospect from a supported sourcing tool or add one manually. Research, notes, drafts, stage and follow-up date stay with that lead. Saving a lead does not email it.
4. Use Cold Outreach to prepare a draft, review it, then record the actual contact and later outcome in the pipeline. Growth Missions, on Pro and above, can explicitly approve existing pipeline prospects and track member-recorded milestones; approval does not send outreach.
5. For content, start with Story Forge (`/dashboard/content?view=story`). Pro can collect attributed research in Signal Atlas (`view=research`); Elite can record media observations and manually entered results in Content Test Track (`view=test`).
6. Use Plans for goals, tasks and dependencies. Apex Decision Room can commit a reviewed decision into linked plan tasks. A plan card does not automatically launch a workflow merely because it is connected, due or complete.

## How to interpret results

- Search snippets are attributed snippets, not quotations of an entire page or a measure of total demand.
- Pipeline outcomes and Growth Mission briefings reflect saved member data, not independently verified sales.
- Content Test Track records manual results; it does not supply automated video analysis or a viral probability.
- Simulation Lab is a fictional, bounded six-agent environment. Its rules mode runs locally and its session does not continue after closing the page.
- The Outbound Engine and Analytics are marked Soon in the dashboard registry. Do not train members to rely on them as live features without a verified release.

Sources: [dashboard behavior](../../web/docs/dashboard-craft.md), [business setup](../../web/docs/business-setup.md), [pipeline](../../web/docs/workspace-upgrades.md), [missions](../../web/docs/growth-missions.md), [content](../../web/docs/feature-replacements.md), [plans](../../web/docs/future-plans.md), [tools and gates](../../web/lib/tools.ts).

Reviewed against repository source: 17 December 2026. No live member account was tested for this note.

