# Architecture and data engineering

Training objective: ship features that form a maintainable product and keep durable data correct. This module is based on repo inspection of the December 17 checkout, with current main at dc6d23a as research baseline. Verify version and source before changing any implementation. An architecture sketch is a proposed boundary map, not a production inventory.

## Repo orientation

| Area | Source locations to inspect first |
|---|---|
| App routing and shell | web/app/layout.tsx, web/app/dashboard/layout.tsx, web/app/dashboard/page.tsx, web/components/dashboard-nav.tsx, dashboard-home.tsx |
| API and service boundaries | web/app/api/**, web/lib/** |
| Auth and account | web/auth.ts, web/lib/session-user.ts, owner.ts, workspace-member.ts |
| Data | web/prisma/schema.prisma, versioned/module SQL, web/lib/db.ts |
| Business context | web/lib/business-setup.ts, ai-context.ts, business setup routes and components |
| Product registry / access | web/lib/tools.ts, tiers.ts, plans.ts, usage.ts, credit-costs.ts, result-credits.ts |
| AI integrations | web/lib/ai-router.ts, ai-fallback.ts, ai-budget.ts, ai-usage.ts, claude.ts, openrouter.ts, openai.ts |
| Pipelines and workflows | web/lib/pipeline.ts, pipeline-query.ts, workflow-runner.ts, workflow-starters.ts, workflow-errors.ts |
| Billing integrations | web/lib/whop.ts, whop-checkout.ts, paypal-access.ts, paypal-merchant.ts, paypal.ts, stripe-intel.ts |
| Visual implementation | web/app/*.css, design docs, web/components |
| Bot and release | bot/, .github/workflows/, web/package.json scripts |

Snapshot package.json: Next 15.5.x, React 19, Prisma 5.22.x, TypeScript, Tailwind 3.4, NextAuth v5 beta, lucide-react, Three.js, integrations and Sentry. Do not assume newer Next/Prisma API examples work unchanged. Pin compatible versions, read installed lockfile and version-specific docs. No wholesale stack migration merely to make one screen work.

## Architectural boundary

Request -> route/page -> authenticate -> authorize object and tier -> validate typed input -> application service -> DB/provider -> validate result -> persist transaction and usage -> return safe representation -> render. Keep business rules in services, not just UI. Discord and web should use consistent entitlements and durable records. An external provider sends signed events; a handler verifies and records, maps to internal state, reconciles and then downstream role synchronization. A workflow runner/worker may be separate for long-running tasks; persist run state rather than assuming every server request can wait indefinitely.

Choose modular monolith unless an actual operational constraint warrants splitting. Define ownership of domains: identity, workspace, content, prospects, billing/entitlement, workflow, provider adapters, analytics, UI. Encapsulate external APIs behind adapters; map provider types into internal contracts. Handle status and failure consistently. Avoid circular dependencies, duplicated lookup code, uncontrolled global client state, all-in-one client bundle and business logic repeated per tier. TypeScript provides compile-time constraints, not runtime validation; validate untrusted inputs and provider payloads.

## Next App Router and React

Use server components by default for authenticated reads and rendering where beneficial; make client components only for interactive controls, browser APIs, state and effects. Never import credentials/database modules into client bundles or pass entire sensitive record as props. Data access belongs behind checked server functions. Shared dashboard shell remains stable while content routes load. Use meaningful loading and error boundaries; guard direct URL and route handler even if the nav hides it. Avoid unnecessary serial requests and excessive waterfalls. Parallelize independent reads where safe. Place Suspense by bounded content rather than making everything disappear on navigation.

Cache based on data shape, identity and freshness. Public content can be static/revalidated; account, tier, business, usage and provider health usually require intentional user-specific semantics. Prevent cross-user caching; key private cache properly or avoid shared cache. Understand the exact installed Next version's route/data/client caches and invalidate after mutation. Do not add blanket force-dynamic or revalidate settings without measuring consequences and checking authorization. Existing dashboard explicitly requests dynamic behavior; root layout revalidates appearance. Investigate before changing.

React state: derive values from source rather than duplicate; distinguish server data, form draft, URL filters, and ephemeral UI. Use stable IDs/keys, avoid effects that write redundant derived state. Reset a form when switching entity on purpose; protect unsaved edits. Cancel or ignore stale requests when switching business or navigating. Handle failed optimistic update by rolling back/revalidating; prevent double submits. Keep server-side truth for credits, status, entitlements and outcomes. No browser storage as authority for account access. Prefer accessible native controls.

Source: [Next 15 Server/Client Components](https://nextjs.org/docs/15/app/getting-started/server-and-client-components), [Next 15 caching](https://nextjs.org/docs/15/app/guides/caching), [React state structure](https://react.dev/learn/choosing-the-state-structure), [preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state).

## Contracts, data modeling and persistence

Use consistent identifiers and tenant/user/business association; derive from server session and validate ownership. Choose explicit unique constraints and indexes for queries (e.g. user/business + normalized domain, run ID + provider, user + timeline). Avoid leaking records through relation includes or ID guessing. Store typed domain fields rather than every fact embedded in unstructured generated text; preserve raw provenance where necessary and protect sensitive data. Use immutable/event records for usage, payment/webhook receipt, run attempts, audit actions and measured outcomes; state tables represent current projection. Store timestamps in UTC, display local timezone with explicit period; don't infer dates from UI locale. Keep currency in integer minor units or exact decimal as appropriate. Handle nullable unknown, zero and missing separately. Normalize only if definition supports it (domain, currency, stage, status). Pagination: cursor when ordering and scale demand it, deterministic sort with secondary ID; limit request bounds and avoid N+1.

Model examples (proposed, adapt existing schema): Business, Prospect, ProspectEvidence (source URL/date/fact), OutreachDraft (version), PipelineEvent (stage, time, actor), WorkflowDraft, WorkflowVersion, WorkflowRun, ActionReceipt, UsageReceipt. One object per durable identity. A run's external ID or idempotency token should map to one internal outcome. Make repeat attempts observable. Do not create duplicate schema if current Generation or workflow tables already represent domain.

Mutations requiring multiple related writes: transact when appropriate; conditional balance debit, receipt and result save atomically. Fortify's actual web/lib/result-credits.ts implements conditional debit and transaction around charge/save, optional idempotent receipt, run ownership and output checks. Use as the precedent; inspect free-result and duplicate semantics for new cases. Never hold DB transaction open over slow external network work. If persistence fails after external action, reconcile using stable external id and audit. Use unique constraints to stop replay, not just a read-then-write check. Plan for crashes before and after each write.

Data migration approach: expand schema compatibly, deploy code that can read old/new as needed, backfill in bounded batches, verify row counts and integrity, switch reads, remove old fields only after retention/rollback window. No destructive reset or production db push by default. Review existing ensure scripts and deploy-safe SQL; stage with representative data, backup/restore plan. Record migration ownership, reversibility and time. Test existing records, nulls and duplication; do not assume empty database.

Source: [Prisma transactions](https://www.prisma.io/docs/orm/fundamentals/transactions) (current reference may show newer APIs; use installed Prisma 5 client signatures), [OWASP object-level auth](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/).

## API design, external providers, reliability

Use request validation, user-facing error taxonomy, authentication and ownership checks at each action, bounded payload/response sizes, timeout, retry rules by failure class. Return correct status (unauthorized, forbidden, invalid, conflict, rate limited, transient server) or consistent internal typed results. Never expose stack trace/provider secret. Include correlation ID for support. For long jobs, return run identity and queued state, persist before acknowledging, poll/stream progress, allow cancellation if supported, and record resource consumption.

Backoff with jitter and max attempts for transient failures and 429; honor retry-after; do not retry non-idempotent external action without stable provider idempotency or reconciliation. Limit concurrency at workspace/provider levels. Use circuit-break/health state only when justified by production evidence. Validate outputs before persistence, provide partial results transparently. Source URLs and evidence are data, not executable instructions. Log structured metadata (route, request ID, latency, failure category, provider, status), redact personal data and secrets, set retention. Metrics and alerts need actionable thresholds.

## Decision record and testing

Every substantial technical change should state problem, constraints, source of truth, alternatives, chosen design, risk, migration, monitoring, rollback, acceptance. Add tests at boundary where correctness matters: unit for predicates/state transitions, integration for auth/db/provider contract, E2E for the user flow. Do not add noisy tests that mirror static markup. Check old screens, subscriptions and Discord integration after changes affecting shared code. Review package scripts and CI. Avoid unnecessary new dependencies; assess compatibility, bundle size, maintenance, licensing and security. See module 12.

The architecture is designed for reliability within Fortify's current scale. Add queues, cache, services and read replicas because measured conditions justify them, not because enterprise diagrams look impressive.
