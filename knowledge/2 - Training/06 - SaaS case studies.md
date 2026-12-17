# SaaS case studies

Primary-source desk research, reviewed 17 December 2026. Each case identifies a public documented behavior or team's own account, derives a Fortify opportunity, sets a boundary, and offers a test. These are comparative research examples, not independently audited products, causal growth studies or copies of an interface. Do not treat marketing claims as verified outcomes.

## 1. Linear — deliberate reduction and coherent app chrome

Evidence: Linear published a 2024 redesign process describing sidebar/tab/header/panel refinement, environment/appearance/hierarchy stress tests, coordinated theme variables, and phased rollout. Its March 2026 refresh explains how accumulating independently useful features led to inconsistent controls and how location and view headers were rationalized.
Sources: [2024 design rationale](https://linear.app/now/a-design-reset), [implementation retrospective](https://linear.app/now/how-we-redesigned-the-linear-ui), [2026 refresh](https://linear.app/now/behind-the-latest-design-refresh).

Fortify lesson: do not redesign only the landing page or a few panels. Inventory the top ten workspaces, define a single shell and component language, stress test across list/board/editor/dialog, and remove duplicate controls. Build a prototype on the most representative screen and validate at different sizes before migrating. Maintain separate location and task controls. Align all label/icon baselines. Introduce calmer hierarchy through semantic tokens rather than dozens of per-page CSS exceptions.

Boundary: Linear's product model is issues/projects; Fortify serves business operations, and should have different navigation taxonomy and brand. Do not imitate its exact UI or claim its success was caused by appearance.

Test: Compare baseline vs prototype on finding the pipeline, returning from a lead result, starting a Halo question, and switching business. Measure task completion, time, incorrect clicks, subjective clarity; record observations under identical fixtures.

## 2. Vercel / Geist — semantic design systems for AI

Evidence: Vercel publicly documents layered color roles and components, including guidance against overlapping translucent borders. Its AI prototyping article explains that a model needs component behavior, composition and brand context beyond appearance. [Geist introduction](https://vercel.com/geist/introduction), [colors](https://vercel.com/geist/colors), [typography](https://vercel.com/geist/typography), [AI prototyping](https://vercel.com/blog/ai-powered-prototyping-with-design-systems).

Fortify lesson: combine source components, an explicit token system, state definitions, assembly recipes, approved visual examples and evaluation. Create a component example page/story catalog with realistic fixtures if future work warrants it. Make the AI read relevant patterns before edits. Keep rules concise enough to fit context and update them as components evolve. A good design tool knows when to use a component, what props do, when not to nest it, and how it reacts to data.

Test: Ask two implementations to build a lead-result list. Compare ungrounded prompt versus this curriculum and shared components under the same requirements. Use rubric, screenshots and functional behavior, not preference alone. Do not adopt Geist wholesale; fit Fortify's existing identity.

## 3. Foundable — product identity and operational work

Evidence: Foundable's public product pages center an AI employee called Ted, connect business creation with ongoing tasks, show the approval of outward actions, and describe a weekly allowance shared across direct prompts and autonomous work. Its AI disclosure explicitly notes probabilistic limitations and review. [Homepage](https://foundable.com/), [Ted at work](https://foundable.com/solutions/run?hl=en), [pricing](https://foundable.com/pricing), [AI disclosure](https://foundable.com/ai-disclosure).

Fortify lesson: Halo can serve as a recognizable coordinator of actual business workflows rather than a disconnected chat feature. Show the active business, task objective, evidence, proposed action, progress log, saved result and approval where needed. Use customer-facing verbs, e.g. find prospects, prepare outreach and track follow-ups. Explain allowances in product terms and make usage estimate, spent amount, reset and actual valid outcome visible. Position Fortify around supported operational loops; avoid being a generic website builder or imitating Ted's persona. Do not promise autonomous posting/sending or full business management unless connected permissions and execution are implemented, tested and visible.

Commercial lesson: a clearly named assistant and consistent task loop can make a wide toolset easier to explain. The homepage's usage/customer numbers and workflow claims are self-reported; neither revenue, adoption, internal architecture nor unit profitability was independently verified.

Experiment: select one existing workflow, from a business setup to validated prospect and saved outreach draft. Test if users can explain the value without hearing a feature list. Assess days-to-first-saved-result, saved-to-follow-up conversion, output quality, and cost per valid result. A safe approval queue prototype could be evaluated before any automatic actions are introduced.

## 4. Intercom — onboarding as a continuing product

Evidence: Intercom's published case describes fragmented onboarding across product teams, a modular framework with progressive steps, and a dedicated onboarding home. It also describes adapting signup to accommodate nontechnical users and enabling earlier exploration. [Modular onboarding](https://www.intercom.com/blog/designing-modular-user-onboarding/), [signup evolution](https://www.intercom.com/blog/yesterdays-signup-wont-work-today/), [customer milestones](https://www.intercom.com/blog/customer-milestones-framework/).

Fortify lesson: welcome a user with a task goal, not an encyclopedia of capabilities. Let users see relevant value without forcing unnecessary provider connections. Use progress only from actual saved events. Offer setup, initial sample/example clearly labeled or a real result, and a next action. Teach deeper tools when needed. Keep help in context. Validate what activation event correlates with actual subsequent retention rather than assuming completing tutorial equals success.

Experiment: compare task-focused setup with existing onboarding entry. Measure completion, time to valid result and 7-day return for cohorts. Do not infer causation from a small uncontrolled difference or use Intercom's claims as Fortify forecasts.

## 5. Raycast — discoverability and fast interaction

Evidence: product manual documents keyboard navigation and searchable commands including quick access to actions and hotkeys. [Navigation](https://manual.raycast.com/navigation), [search bar](https://manual.raycast.com/search-bar), [quickstart](https://manual.raycast.com/quickstart).

Fortify lesson: the product has a broad tool inventory, so a permission-aware searchable command palette can help experienced members reach known tasks. Provide keyboard hint, meaningful results, recent use, exact active business scope and an accessible fallback. Search actions should be backed by allowed routes and actual capabilities. Keyboard shortcut must not conflict with browser/system or trap focus. Keep descriptive navigation for new users.

Test: navigate through six common tasks with keyboard only; select and dismiss results; confirm action suggestions cannot bypass entitlement. Measure discovery and time versus ordinary rail.

## 6. Notion — useful shared objects across views

Evidence: Notion's public help documents database records, customizable views, filters and templates. [Database overview](https://www.notion.com/help/intro-to-databases), [views and filters](https://www.notion.com/help/views-filters-and-sorts), [templates](https://www.notion.com/help/database-templates).

Fortify lesson: a prospect, draft, mission or plan is a persistent object, and its contexts/views should point back to the same record. A board and table should not be independent copies. Filters and visible properties can change without altering data. Starter templates accelerate repeatable work if they are editable and grounded in actual schema. Favor useful objects over one-off AI text.

Test: create a prospect, edit it in detail, move stage in board, verify table, reload and revisit from Halo; ensure identity and permission remain consistent.

## 7. HubSpot — sales pipeline as explicit state

Evidence: HubSpot help explains configuring object pipelines and stages, and rules controlling progression. [Manage pipelines](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines), [pipeline rules](https://knowledge.hubspot.com/object-settings/set-up-pipeline-rules).

Fortify lesson: design a lead pipeline with meaningful states, allowed transitions, history, due actions, and transparent filtering. Define what stage counts mean. Record a member's actual outcome and avoid treating draft generation as contact or a booked meeting. Analytics should derive from state and timestamps, not inferred enthusiasm.

Experiment: track how often saved leads become next actions and recorded outcomes; test unconfigured pipeline states, duplicate leads, undo/retry, and inaccessible records.

## 8. n8n and Temporal — visible workflow execution

Evidence: n8n provides execution history and node-data mapping documentation; Temporal documents persisted workflow progress and retry behavior. [Execution history](https://docs.n8n.io/workflows/executions/all-executions/), [data mapping](https://docs.n8n.io/data/data-mapping/data-mapping-ui/), [durable execution](https://docs.temporal.io/durable-execution), [retry policies](https://docs.temporal.io/encyclopedia/retry-policies).

Fortify lesson: a workflow is not a diagram; it is validated configuration plus a versioned execution and record of side effects. Every run needs status, timestamps, inputs/outputs with secrets redacted, errors, retry rules and evidence. Keep execution separate from editor draft. Use typed mapping, ownership, timeouts, approval, and idempotency. Adopt simple infrastructure before importing a new general-purpose engine; do not infer n8n or Temporal internals from the screenshot references.

Test: intentionally fail an action; confirm retry does not duplicate sending, and user can understand and recover. Simulate worker interruption and check durable state.

## 9. Stripe — trust through billing transparency

Evidence: Stripe documents its customer portal for self-service subscription management and webhooks for asynchronous billing changes. [Portal introduction](https://stripe.com/blog/billing-customer-portal), [webhooks](https://docs.stripe.com/webhooks).

Fortify lesson: show current entitlement, provider status, period/limits, usage and direct management; reconcile server-side with verified payment events rather than treating the checkout redirect as payment truth. Reduce support friction and renewals confusion. Treat provider outage or pending payment as explicit state. Actual Fortify payment provider behavior must be verified separately; this is a design precedent, not recommendation to replace a payment provider.

Experiment: a staging customer completes purchase, changes plan, cancels, expires and retries payment. Check UI, server entitlements and Discord roles match; allow expected processing delay with visible status.

## 10. Shopify — performance and conversion as the same problem

Evidence: Shopify publishes checkout optimization and design guidance for reducing friction in the purchasing journey, including checkout layout and performance. [Checkout optimization](https://www.shopify.com/blog/checkout-process-optimization), [checkout design](https://www.shopify.com/blog/one-page-checkout).
Fortify lesson: a visually beautiful public page is useless if product meaning, signup, payment or mobile interaction are slow/confusing. Keep price and next step visible, simplify forms, handle error recovery. Measure actual funnel transitions with privacy-conscious events. Do not transfer retail conversion figures to a SaaS subscription or treat vendor content as independent proof.

## 11. PostHog and ChartMogul — instrument outcomes

Evidence: PostHog describes funnels and retention reports; ChartMogul documents recurring revenue movement and retention reporting. [Funnels](https://posthog.com/docs/product-analytics/funnels), [retention](https://posthog.com/docs/product-analytics/retention), [MRR retention](https://help.chartmogul.com/article/143-chart-net-mrr-retention).
Fortify lesson: define real events and denominators before designing analytics. Track activation, recurring useful work, conversion, cancellation and gross margin. Preserve source and cohort time range. Avoid confusing usage with value or payment volume with MRR. Small samples require qualitative feedback and honest uncertainty.

## Synthesis for Fortify

| Adopt | Reason | Verify |
|---|---|---|
| Stable shell and semantic design system | Coherence through growth | Cross-screen screenshots, keyboard and task tests |
| One named assistant connected to durable work | Clear narrative | Actual valid results and saved outputs |
| Contextual onboarding | Earlier genuine value | Activation cohort comparison |
| Multiple views of same records | Operational continuity | Edit/move/reload |
| Run history and explicit approval | Trustworthy workflows | Retry and side-effect tests |
| Transparent billing and usage | Trust | Reconciliation and negative-path tests |
| Measured outcomes | Avoid guesswork | Instrumentation and metric definitions |

Prioritize one complete operational loop before extending breadth. Use the customer path and validated repository facts to decide which loop; none of the cited examples dictates an exact business model for Fortify.
