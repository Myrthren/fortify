# Features and access

This is an implementation map, not a claim that every provider is configured in production. The [dashboard registry](../../web/lib/tools.ts), server checks and [tier limits](../../web/lib/tiers.ts) take precedence over marketing copy.

| Area | Current behavior | Access / limit |
| --- | --- | --- |
| Story Forge | Save five story beats, compare openings, approve and export. | Free |
| Signal Atlas | Attribute observations and search snippets, group questions and create briefs. | Pro |
| Content Test Track | Review media, annotate moments, compare versions, enter results manually. | Elite; no automated video analysis or connected analytics here |
| Brand Voice Studio | Save a writing voice. | Pro |
| Business Setup / Company DNA | Store business context for other tools. | Pro; business count varies by plan |
| Lead Pipeline | Save prospects and drafts, edit stages and follow-ups. | Dashboard |
| Growth Missions | Approve saved prospects and track member-recorded milestones. | Pro; approval does not send outreach |
| Lead Sourcing / Extractor | Research and score leads, extract available social contacts. | Pro |
| Fortify Recon / Weekly Lead Pack | Find local businesses; recurring pack includes drafts. | Elite |
| Cold Outreach | Generate and save messages. | Free allowance; larger paid allowances |
| Funnel Auditor / Website Pulse | Audit landing pages and public site readiness. | Pro |
| Trend Radar / Competitor Scanner | Watch topics and research rivals. | Radar has Free allowance; Scanner Pro |
| Competitor Watch | Compare readable page text and alert on changes. | Elite |
| Decision Room | Compare options and commit a choice into linked plan tasks. | Apex |
| Plans | Save goals, dependencies and reviewed procedure links. | Dashboard; execution has separate checks |
| Workflows | Configure multi-step procedures. | Elite |
| Simulation Lab | Three visual environments share a deterministic fictional six-agent engine. | Dashboard; AI mode requires server configuration |
| Shopify / Revenue / Meta Ads | Connected operating data. | Pro; useful data requires connection |

Community surfaces include directory, forums, deal board and messages. The Discord bot provides commands, chat, onboarding, support and a GitHub update log.

**Unavailable or bounded:** Outbound Engine is Soon unless NEXT_PUBLIC_OUTBOUND_ENABLED is true; Analytics is marked Soon. Mastermind Pods await sufficient Apex membership. Test Track uses manual results and does not persist device-local video. Simulation Lab does not train a real model, execute business actions, or run after its page closes; its session is device-local.

Sources: [tools](../../web/lib/tools.ts), [tiers](../../web/lib/tiers.ts), [content](../../web/docs/feature-replacements.md), [missions](../../web/docs/growth-missions.md), [simulation](../../web/docs/research-institute.md), [plans](../../web/docs/future-plans.md).
Reviewed against source: 17 December 2026. Live access and providers not checked.

