# Fortify package and positioning proposal

Status: draft for review. The prices below are proposed GBP monthly prices. Do not enable checkout until the provider plans charge these exact amounts and the migration is arranged.

| Customer plan | Internal tier | Monthly | Core job | Capacity retained from existing tier |
| --- | --- | ---: | --- | --- |
| Free | FREE | £0 | Try Fortify | 100 starter credits, 10 outreach drafts/month, 5 trend topics |
| Start | PRO | £24 | Build a business profile and find first prospects | 500 credits/month, 50 outreach drafts, one writing voice, 3 competitors, 5 audits |
| Grow | ELITE | £69 | Build a repeatable prospecting routine | 1,500 credits/month, 15 weekly local prospects with drafts, local search, competitor alerts and workflows |
| Scale | APEX | £149 | Increase capacity and plan the next move | 5,000 credits/month, 25 weekly prospects, monthly growth brief, decision planning and higher limits |

The lower prices are a deliberate test of a clearer entry path. Existing allowances and access gates remain in place for this draft, so the economics must be reviewed against real usage before release. Credits pay for data-heavy actions; avoid promising unlimited data usage. AI chat still has a shared weekly allowance. Outbound sending, analytics integrations and Mastermind Pods must stay marked as unavailable until operational.

## Product language and workflow

Lead with the job: set a growth goal, review prospects, prepare outreach, then track progress. The dashboard directory and pricing comparison use plain descriptions. Internal `PRO`, `ELITE`, `APEX` values, routes and Discord role IDs remain stable to avoid breaking entitlement checks. Older feature names may remain inside dedicated tool screens and documentation until those screens are revised; they are not separate new capabilities.

| Existing public name | Primary new label |
| --- | --- |
| Growth Missions | Growth Goal |
| Lead Extractor / Fortify Recon / Weekly Lead Pack | Social Prospects / Local Prospects / Weekly Prospects |
| Lead Sourcing / Cold Outreach | Prospect Scoring / Outreach Drafts |
| Competitor Scanner / Competitor Watch | Competitor Research / Competitor Alerts |
| Company DNA / Business Setup | Business Context / Business Profile |

## Billing cutover and existing members

The user has chosen to move existing paying members to the new prices. A site deploy alone cannot change existing billing agreements. Complete these steps in the provider accounts, with a subscriber inventory and renewal dates, before flipping the release flag:

1. Create or update Whop plans at £24/£69/£149, and configure `WHOP_PLAN_START/GROW/SCALE` and `WHOP_CHECKOUT_START/GROW/SCALE`. Preserve old `WHOP_PLAN_PRO/ELITE/APEX` mapping during migration.
2. Create PayPal plans at the new prices and configure `NEXT_PUBLIC_PAYPAL_PLAN_START/GROW/SCALE`. Keep old PayPal plan IDs configured for subscription activation until no legacy members remain.
3. Confirm provider-supported handling for existing memberships, consent and notification timing in each provider. Migrate every member there; do not silently change Fortify's database tier as a substitute for updating their billing agreement. Reconcile old and new subscriptions by member to avoid double charges or loss of access.
4. Test each new checkout, webhook/membership sync, cancellation, Discord role, and an existing member renewal in staging. Confirm checkout totals match displayed prices and affiliate attribution survives Whop plan changes.
5. Notify members of the price and effective renewal date through the provider workflow, update terms and support copy, then set `FORTIFY_NEW_PRICING_READY=true`. With the flag unset, the draft site shows plans but offers no mismatched paid checkout.

The Whop membership lookup in this branch still uses the legacy API path; that separately identified migration must be completed and verified before a billing cutover. Do not merge this proposal to production as a billing launch while that path is unresolved.
