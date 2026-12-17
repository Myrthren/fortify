# Performance, testing and releases

A feature is not finished when code compiles or a static screenshot looks good. Demonstrate relevant behavior with evidence, and distinguish local verification, preview, deployed and live verified states.

## Performance budgets

Current web stack uses Next 15, React 19 and optional WebGL/Three.js visuals. Prefer server rendering of noninteractive content, minimal client islands, stable route shell, selective code loading, reasonable data pagination. Measure before and after; do not remove meaningful content solely for a lab benchmark.

Core Web Vitals good reference thresholds: largest contentful paint (LCP) at most 2.5 s, interaction to next paint (INP) at most 200 ms, cumulative layout shift (CLS) at most 0.1, at the 75th percentile of page visits for the relevant device cohort. Field measurement matters; lab results are useful for diagnosis but no guarantee. [web.dev Web Vitals](https://web.dev/articles/vitals). Targets for Fortify as a proposal: stable chrome on route change, first interaction immediately acknowledges action, no significant layout shifts from loading, avoid long main-thread tasks, keep dashboard JS route-specific and detect regressions versus baseline. Track p50/p95 server request and job latency per tool; establish actual budget based on provider behavior and customer needs. Async jobs have visible state and timeouts; don't claim instantaneous AI output.

Performance tactics:
- Reserve image dimensions, compress and use responsive sizes; prioritize only actual LCP asset. Lazy-load offscreen media and heavy canvas/components. Use self-hosted optimized fonts and limited variants; check font swap.
- Avoid multiple ambient animations, large blur layers or full screen GPU filters. Pause WebGL when hidden/offscreen/reduced motion. Provide still fallback. Inspect memory and CPU on lower-power devices.
- Use stable skeletons, preserve current navigation/header, avoid unnecessary refetches. Parallelize independent reads; use indexes and bounded queries. Profile API and DB hotspots and N+1.
- Use appropriate cache policies per Next version and data audience; do not cache authenticated user data globally. On mutation invalidate correct data.
- Prevent render churn: derive state once, keep local UI state local, use stable keys and measure before memoization. Debounce search with cancellation/race guard; don't block keystrokes. Virtualize/paginate only meaningful large lists and preserve accessibility.
- Inspect network waterfall, bundle analysis, JS execution, hydration, console errors, layout shifts, and production traces. Reduce costly decorative effects only after confirming. Review mobile network and device limitations.

## Testing pyramid for this repo

Current web/package.json includes build with Prisma generation and ensure scripts, and focused scripts test:whop, test:workflows, test:fallback, test:ai-routing, test:advisor, test:billing, test:business, test:dashboard, test:navigation, test:plans, test:result-credits and more. Inspect actual commands and required env, because build scripts may access/mutate schema. Use isolated staging or local test DB with safe fixtures. Avoid running production schema commands for a visual change.

| Change class | Meaningful proof |
|---|---|
| Styling with no behavior impact | Screenshot at same fixture/viewport/theme, focus and layout check, build if affected |
| Navigation or overlay | Desktop/mobile/keyboard, direct route and back/forward, no blocking overlay, click/scroll/focus evidence |
| Data feature | Unit business predicates, API auth/ownership + integration with controlled DB, real save/reload, empty/error/partial |
| AI output | Structured validation + grounded reference fixture, no invalid charge, fallback/retry/cost, user flow |
| Billing/credits | valid signed event staged, duplicate/order/invalid, correct balances, entitlement role, reconciliation |
| Workflow external actions | run state, version, approval, failure/retry/idempotency, external confirmation only with authorized test |
| Migration | backup/restore test, compatibility with old rows, backfill integrity, rollback or forward repair |
| Public website | link/CTA, auth redirect, real mobile, metadata, accessibility, performance and checkout states |

Use deterministic unit tests for high-impact state and calculations; integration testing for server boundaries; E2E for representative tasks. Mock third-party failure modes and test real provider sandbox/staging separately. Do not depend on unrelated external sites for ordinary CI. Playwright tests should use user-visible role/name and robust assertions; avoid fixed sleeps and incidental CSS selectors. Use screenshot baseline only with consistent viewport, fixture, theme, fonts, browser and OS. Review diff meaningfully; screenshot matching alone does not prove action correctness. Accessibility scan + manual keyboard/focus/reading/contrast check. [Playwright best practices](https://playwright.dev/docs/best-practices), [visual comparisons](https://playwright.dev/docs/test-snapshots), [accessibility](https://playwright.dev/docs/accessibility-testing).

## Preview protocol

Before changes, select relevant routes and fixtures and capture baseline screenshots; if no access, state why and gather available source. Work in isolated branch from latest main. Preserve existing user's changes. Use a controlled account with synthetic records or cleared staging dataset. Capture after images for desktop, small laptop, mobile, light and dark, empty/populated/error where relevant. Inspect at normal magnification and actual viewports. Compare hierarchy, alignments, contrast, layout and hit targets. Check real user flow: click CTA, mutation, feedback and reload; keyboard test; verify console; direct route auth. Capture actual preview, not design mock alone. Report preview URL and status, do not present screenshot as live proof.

UI review order: silhouette/layout at small scale, spacing and content alignment, type/color, material and polished controls, interaction states, edge cases, responsive, accessibility, performance. Iterate if any rubric fails. A repeated screenshot that adds no evidence is unnecessary.

## Safe delivery workflow

1. Verify repository head, current task, status and relevant AGENTS instructions. Identify risks, cleanly isolate branch; make no unrelated rewrites.
2. Plan change with concrete acceptance and source references. Implement incremental coherent changes.
3. Run relevant build/type checks and focused tests. Check working diff for secrets, unintended files, large binaries, generated output, obsolete links. Update affected vault note in same change and public Halo truth file when customer-facing fact changes.
4. Create preview/staging and inspect. Use production-like env with secrets kept protected; report any missing env/provider access. Don't expose real user data in screenshots. Test migration separately if needed.
5. PR explains problem, changes, tests, screenshots, known limits, migration/release impact. CI status and branch review appropriately; don't claim live deployment from merge.
6. Deploy through actual approved workflow; monitor logs/error/latency/entitlement state; smoke tests after release; ensure correct commit/environment identity. For risky changes, prefer flag/ramped rollout, compatible schema and explicit rollback where supported.
7. Document status: coded, tested locally, preview verified, merged, deployed, live verified, limited, proposed. If external provider can't be accessed, be explicit. Verify customer-impacting changes and Discord update log behavior when applicable.

GitHub environments can scope secrets and protection rules; use current repo deployment process and documentation. Existing repo workflow knowledge-vault.yml enforces docs updates when non-knowledge files change. Inspect check-clickable workflow and staging host integration. No feature release needed for a training-only docs commit. [GitHub deployment environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), [Next 15 production checklist](https://nextjs.org/docs/15/app/guides/production-checklist).

## Incident and rollback

Define detection (error spikes, payment mismatch, duplicate external action, navigation break), owner and mitigation. First limit harm (disable affected flag/worker where authorized), preserve data and evidence, identify scope/commit. Roll back compatible code or forward-fix data migration after checking state; do not blindly revert a schema/migration. Reconcile affected billing records and provider effects; undo where supported and authorized. Report verified impact, uncertainty, actions and recovery. After incident, update regression fixture and training note with root cause and prevention rather than vague blame. No secret exposure in incident logs.
