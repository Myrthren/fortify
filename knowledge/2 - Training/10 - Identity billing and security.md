# Identity, billing and security

This is a build standard for account integrity, SaaS entitlements, credit charging and connected business data. It does not establish live integration health or current law. Provider rules change; check official documentation and real staging behavior before releases.

## Authentication and authorization

Authenticate: establish identity from trusted server session and OAuth callback; never trust client-supplied user ID or tier. Authorize: at every object read and write, check user/workspace membership, required role, permission and if applicable plan entitlement. Use explicit owner or admin checks, not UI visibility. Fetch by record and ownership or validate relationship before response. Verify direct API calls, browser route, Discord command, background workflow, webhook and admin route separately. A member cannot access another member's business, records, files, run outputs, prompts or billing by guessing IDs. Use least privilege; avoid broadly exposing provider tokens. Check login link/callback and redirect allowlist. Session cookie settings, state and CSRF protection should match framework recommendations; OAuth scopes minimal and revocation/reconnect visible.

Fortify currently involves Discord identity and a shared database. Alternative sign-in should map existing account safely, not create split paid identities or grant cross-account access. Design account-link proof, collision behavior, unlink/recovery, Discord role synchronization, provider-based subscriptions and ownership; test an existing paid Discord customer and a new account. Do not approve unknown account merges. Repo sources: web/auth.ts, web/lib/session-user.ts, oauth-state.ts, owner.ts and workspace-member.ts.

## Entitlements and pricing

Treat internal entitlement as server-calculated state derived from verified provider membership/payment and policy. One authoritative source for plan-to-feature mapping shared across entry points. Tier display names, provider plan IDs, included usage, reset periods and role IDs are separate concepts. Do not rely on local storage, Discord role alone, checkout success URL or frontend hidden controls. Verify plan and account linkage. Account states: free, active paid, pending, cancellation scheduled, expired, failed payment/retry, refund/dispute, disconnected/unlinked; choose exact behavior per actual provider and policy. Show accurate period and dates if source exists. If status reconciliation uncertain, fail safely, preserve access according to defined policy where appropriate, and surface recovery. No silent permanent downgrade because a provider transiently fails. Billing changes require migration decision, customer communications where authorized, and reconciliation of all paying accounts.

Current tier limits and plans may differ from user proposals. Source truth: web/lib/tiers.ts, plans.ts, credit-costs.ts, checkout handlers, provider plan maps, bot grants. Product docs and public copy must agree with deployed code. Check subscription updates, renewal, upgrade/downgrade, cancellation at period end, refund, failed charge, reactivation, multiple providers and retries. Don't infer provider success solely from a 200 response or test script.

## Webhook implementation invariant

1. Receive raw request on HTTPS, bound size, verify signature and timestamp using correct provider method/secret. Parse only after verification as required by provider SDK. Reject invalid signature; don't log payload/secret.
2. Validate event type/schema, source account/company and reference. Record event ID once with durable unique key; reject replay and avoid duplicate side effects.
3. Map to internal account and membership securely. If not linked, handle pending reconciliation instead of guessing.
4. Process in atomic state update where possible; recognize out-of-order and stale events, fetch authoritative membership/payment state when required. Persist processing outcome before acknowledging or use durable queue.
5. Retry transient failure with backoff and record attempts; dead-letter/alert repeated failures. Ensure safe replay.
6. Reconcile periodic/administrative checks, compare provider and app entitlement, then sync Discord role separately with retry/idempotency.
7. Test duplicate, missing, delayed/out-of-order, invalid, unknown account, provider outage and lost role sync. Use staging verified event; real live flow requires authorized test with account and mapping.

Whop's current webhook docs identify signed notifications and standard webhook verification; its migration documentation and API versions must be checked for obsolete endpoints. The older checkout source includes a Whop lookup and past notes have flagged compatibility; this is a verification task, not a claim of active outage. Stripe's docs illustrate duplicate/order handling, and should not be substituted for Whop/PayPal rules. [Whop webhooks](https://docs.whop.com/developer/guides/webhooks), [Whop migration](https://docs.whop.com/developer/api/migrate-from-previous-versions), [Stripe webhooks](https://docs.stripe.com/webhooks).

## Credits and usage

Core user policy: customers lose credits only on validated results. Pre-check entitlement/quota and estimated cost, but no debit merely because job starts. Validate output against task-specific contract and evidence. For empty/invalid/failure, record status and internal provider cost, no charge; present retry or fix. For accepted result, persist result, immutable receipt and conditional debit in a single SQL transaction (or existing equivalent). Stable idempotency receipt across asynchronous retries; concurrency must not overspend. Replayed successful job returns saved result, no second debit. If no credits at successful completion, rollback and explain; explicit reservation would need its own approved semantics. Current result-credits.ts is an implementation precedent, not a universal guarantee; audit tool-specific callers, free/no-cost results and edge cases. For usage reporting, distinguish tokens/provider spend from customer credits and weekly allowances. Never reveal internal keys. Show allowance and reset only when reliably calculated.

Example acceptance:
- Two concurrent completions cost 50 with balance 50 -> at most one accepted debit; other explicit no-charge failure/duplicate as applicable.
- Duplicate callback with same receipt -> one saved outcome, one debit.
- Provider returns malformed or fabricated citation -> no debit, failure status, useful error.
- Save throws -> entire transaction rolls back.
- User attempts to fetch another user's provider run ID -> denied.

## Security and privacy threat model

Threats: cross-tenant object access, broken auth, insecure redirects/CSRF, untrusted external URL fetch (SSRF), injection/XSS, excessive resource consumption, secret exposure, webhook forgery/replay, compromised integration credentials, prompt injection/excessive AI agency, unsafe logging and dependencies. For URL fetching/scraping, validate allowed schemes/hosts, reject private/local/metadata destinations and unsafe redirects with appropriate network defense, limit redirects/content length and time. Sanitize output according to rendering context, escape untrusted HTML, never execute arbitrary model output. Do not embed credentials into frontend env or logs. Protect uploads by size/type validation and storage access; use scoped URLs where needed, deny private content. Rate-limit expensive and auth actions; prevent abuse and monitor cost. Keep secrets in host secret store, separate environments and rotate compromised keys. Validate dependency updates with security advisories and builds. Use least-privileged tokens and permission scopes; do not expose secrets in docs, screenshots or issue bodies.

Privacy: collect only necessary data, define purpose and retention, access limits, export/deletion and vendor sharing; log redacted IDs/outcomes rather than raw conversations or contacts. Make visibility and consent clear. Verify applicable data protection and electronic outreach requirements with current authoritative guidance before launching features. ICO principles provide useful general grounding, not a blanket compliance determination. Avoid automated external outreach without explicit authorization and applicable compliance checks. [ICO data protection principles](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/).

## Security release review

Review API and database ownership checks; test two distinct accounts and forbidden requests with real server auth. Verify response redaction, payload limits, rate limiting and CSRF as applicable. Test webhook replay and signature failure. Check UI shows pending/error appropriately without disclosure. Review audit logs and monitoring without PII. Verify actual payment/role provider contract and record what did not test. Never mark live health merely because unit tests pass. [OWASP API object authorization](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/), [OWASP prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [OWASP excessive agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/).
