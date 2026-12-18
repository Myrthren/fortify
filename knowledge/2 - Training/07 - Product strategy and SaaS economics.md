# Product strategy and SaaS economics

Training objective: build software that delivers recurring value and can fund itself. Do not confuse an attractive app, many tools, clicks, Discord members, or generated text with a viable product.

## Product discovery and prioritization

Start from a specific user and job. For Fortify: an online business owner trying to find prospects, prepare outreach and keep track of progress is an example already supported in the product story. Clarify how users solve the job today, frequency, cost/time, what they dislike, constraints, willingness to pay and evidence of value. Conduct short moderated task sessions; don't lead interviewees toward a feature request. Ask for the last real example, observe the workflow, record exact friction and distinguish opinion from observation. Research a handful of actual users and cohort behavior before big platform expansion. Sources: [GOV.UK user research](https://www.gov.uk/service-manual/user-research/how-user-research-improves-service-design), [moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing).

Define a feature brief: user segment / job / current problem / measurable desired outcome / non-goals / prerequisites / constraints / risks / ideal flow / alternatives / acceptance. Prioritize with reach, impact, confidence and effort, but don't invent scores: give ranges and label judgment. Security and business-critical correctness outrank cosmetic backlog. Prefer complete loops over isolated tools that leave work for the customer. Ask: can user find, generate, validate, save and act? Who owns result? Can they return later?

## Activation and recurring value

Proposed activation hypothesis: new customer saves business context (where plan allows), obtains one valid prospect/research result, and saves or takes a meaningful next action. Adjust for different jobs and tiers. Time-to-first-value: from signup to first meaningful verified result, include cohort window and median/p90. Distinguish unfinished setup and intentional exploration. Show contextual start action and relevant example; never force connection for a use case that does not need it. Offer clear follow-up after success, not an empty screen.

Recurring value: return to saved pipeline, follow-ups, competitor observations, content tasks, mission outcomes and automations. A saved artifact is more durable than chat text. Design lifecycle around user need, not spam notifications; preferences and consent matter. Use clear upgrade triggers when feature/usage restriction actually blocks a desired action.

## Metrics dictionary (proposed, not current figures)

| Metric | Definition / caution |
|---|---|
| Signup conversion | unique eligible signups / eligible landing visitors over same window; specify acquisition source |
| Activation rate | activated signup cohort / eligible signups within stated days |
| First value time | duration from signup to validated first outcome; include non-activated fraction separately |
| Weekly meaningful workspaces | distinct workspaces performing chosen value event, not generic page views |
| Paid conversion | trial or free cohort converting to paid within defined window |
| MRR | normalized monthly recurring subscription value; exclude one-off purchases, clarify currency and discounts |
| Logo churn | customers lost in period / paying customers at start, defined eligibility |
| GRR | (start MRR - churn - contraction) / start MRR; exclude expansion and new business |
| NRR | (start MRR - churn - contraction + expansion) / start MRR; no new customers; define reactivation treatment |
| Contribution per plan | net recurring receipts minus direct serving/provider/payment costs; state what isn't allocated |
| CAC | acquisition costs / new paid customers for comparable period/attribution; separate paid/organic |
| CAC payback | CAC / monthly contribution per acquired customer, when meaningful and positive |
| Result efficiency | cost per validated result; include failed provider cost and retries |
| Refund/support burden | refunds by reason, support hours per cohort, billing mismatches |

Example arithmetic only: opening MRR £1,000, churn £100, contraction £50, expansion £200, new £300 -> closing £1,350 (assuming no other movement), GRR 85%, NRR 105%. This is not Fortify financial data. For low sample sizes use counts and raw cohort tables, not falsely precise percentages. Compare equivalent periods, plan cohorts, and acquisition channels. Do not claim one decision caused growth from an observational correlation. Source: [ChartMogul metrics glossary](https://help.chartmogul.com/article/166-subscription-analytics-glossary), [GRR](https://help.chartmogul.com/article/142-chart-gross-mrr-retention), [NRR](https://help.chartmogul.com/article/143-chart-net-mrr-retention).

## Pricing, packaging and costs

Choose tier boundaries around value and resource consumption. Separate customer-facing plan names, feature entitlements, credits included, reset and per-run cost. Keep names simple and value comprehensible. Pricing experiments require evidence of willingness to pay and migration implications. Product memory contains proposals beyond existing tier labels; do not treat proposals as live. Read actual tiers.ts, plans.ts, provider mappings, checkout and Discord roles before changing anything. No payment or migration without an approved, explicit release plan.

Compute low/base/high consumption: customers by plan × results per customer × provider attempts per result × cost per attempt + hosting/storage/email/fees/support. Consider free abuse, failed output cost, expensive tools, high usage and provider volatility. A £1 revenue increase is not £1 profit. Make credits predictable, support limits and avoid masking failures behind paid consumption. Maintain per-user/provider rate budgets and sensible quota guardrails. If prices change, document effective date and customer treatment; verify recurring charge, feature access and cancellation/refund paths.

## Instrumentation

Develop a small event taxonomy before dashboards. Proposed events: account_created, business_context_saved, result_requested, result_validated, result_failed, result_saved, prospect_stage_changed, draft_created, action_approved, action_executed, workflow_completed, subscription_entitlement_changed, cancellation_requested. Include event ID for dedupe, timestamp, anonymous or authorized actor/workspace identifier, tool/plan, outcome category and request ID. Avoid prompts, PII, raw provider credentials and sensitive content in analytics. Record billing from server sources and meaningful completion after successful persistence. Track errors separately from success. Establish retention/deletion and access limits. Instrument only what supports decisions; avoid sending data to new third parties without proper user direction and privacy handling.

Proposed reporting: funnel cohort signup -> setup -> first valid result -> save -> return; segmented by intended job and acquisition source; reasons for drop-off from interview and error evidence. Run small controlled experiments with one hypothesis, baseline, metric, guardrails and duration; no fabricated uplift or stopping simply after a promising early result. Source: [PostHog funnels](https://posthog.com/docs/product-analytics/funnels), [retention](https://posthog.com/docs/product-analytics/retention), [Intercom customer milestones](https://www.intercom.com/blog/customer-milestones-framework/).

## Operational decision sequence

1. Fix product blockers (auth, entitlement, result accuracy, navigation and reliability).
2. Establish a clear existing workflow and first value, make it polished and fast.
3. Measure return and willingness to pay; talk to real users.
4. Improve related flow and distribution before adding unrelated breadth.
5. Review cost per valid result, pricing, support and churn.
6. Release in small increments with evidence; keep the knowledge vault current.

The curriculum is a way to teach good decision-making, not to force every project into a growth framework. Verify existing business facts; suggestions above are hypotheses to test.
