# Current state and open decisions

This is a **state record**, not a dated delivery promise. Update it when code, configuration or live verification changes the answer.

## In the current repository

- The dashboard contains persistent business context, a lead pipeline, Growth Missions, content workspaces, research tools, Plans, Decision Room, Workflows and a bounded Simulation Lab.
- The public homepage focuses on prospects, outreach preparation and progress tracking.
- The coded monthly tiers are Free �0, Pro �29, Elite �79 and Apex �199. Paid tier monthly credits are 500, 1,500 and 5,000. Weekly included Claude allowances are �2, �4 and �10 respectively; alternative model usage still incurs provider cost.
- The Outbound Engine is shown as Soon unless its build-time enable flag is true; Analytics is shown as Soon. Mastermind Pods are described as awaiting sufficient Apex membership.

## Discussed, not established as shipped

- A subscription redesign has discussed Max �129, Ultra �299, a possible Hydra tier and migrating existing paying members. The code's price and entitlement tables have not been changed to those proposals in this review.
- Additional sign-in methods beyond Discord have been considered. Current Auth.js configuration has Discord as its provider.
- Halo and white-accent dashboard work are part of the product direction, but a complete live site-wide brand and visual check was not performed here.

## Verification before calling a release complete

| Change type | Check the actual result |
| --- | --- |
| Billing or tier | Coded plans, server gates, configured provider plans, real linked membership, webhook and Discord role |
| Authentication | Complete Discord callback and session on production and a preview, not merely the first redirect |
| AI | Web and bot provider configuration, shared usage ledger, actual model response and spend |
| Bot | Railway deployment and actual command or webhook behavior; a web push alone is insufficient |
| Design | Deployed desktop and mobile interface, rather than a mockup or passing build |

Sources: [plans](../../web/lib/plans.ts), [tier limits](../../web/lib/tiers.ts), [tool registry](../../web/lib/tools.ts), [auth](../../web/auth.ts), [AI routing](../../OPENROUTER.md), [release acceptance](../../UPGRADE_ACCEPTANCE.md), [bot deploy](../../bot/railway.json). See also [[Decisions and discrepancies]].

Reviewed against repository source: 17 December 2026. No production status claim is made.

