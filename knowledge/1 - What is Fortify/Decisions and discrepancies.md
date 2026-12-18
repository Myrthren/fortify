# Decisions and discrepancies

Keep proposals here until code, configuration and live checks establish shipped behavior.

## Open decisions

- A subscription redesign has discussed Max £129, Ultra £299, possible Hydra, and moving existing payers. No final tier table, migration policy or deployed checkout was verified in this review. Code still uses Free / Pro £29 / Elite £79 / Apex £199.
- Additional sign-in beyond Discord has been considered. Current auth code configures Discord.
- A new dashboard reference with white accents has been requested. Visual acceptance of a deployed result remains separate.

## Source mismatches and release checks

1. [Bot product knowledge](../../web/lib/fortify-knowledge.ts) is served to Discord, separately from this vault. It still lists support@fortify-io.com and older assistant wording, while customer-facing pages use fortifyteam.io@gmail.com and the UI says Halo. Its Whop linking and Discord-role guidance is not a live verification; check a controlled support reply after the release checks below.
2. Whop membership sync ([draft PR #37](https://github.com/Myrthren/fortify/pull/37)):
   - **Observed on 15 December 2026:** the deployed `759bde3` release called the retired `/v2/memberships` endpoint, which returned HTTP 410. This breaks the membership lookup used for linking and access reconciliation; it does not establish a checkout outage or identify affected customers.
   - **Implemented in this draft, not deployed:** [Whop membership lookup](../../web/lib/whop.ts) uses the Current API with account/user scoping and variant-to-tier mapping. Incomplete or malformed responses fail without changing paid access. The focused suites passed 17 Whop and 9 billing tests with mocked providers, including simulated signed events and Discord-role outcomes.
   - **Required before release:** configure `WHOP_ACCOUNT_ID`, confirm `member:basic:read`, and run a read-only lookup that returns the expected variant and tier for a known active test member. An HTTP 200 alone is insufficient. Confirm database isolation before enabling a Netlify preview because its build runs SQL. In the isolated preview, verify a current signed webhook and the resulting paid tier and Discord role. Keep the PR in draft until these checks pass.
3. README and setup material may lag code or a proposal. Check [plans](../../web/lib/plans.ts), [tiers](../../web/lib/tiers.ts), [tool registry](../../web/lib/tools.ts), server gates and configured payment plans together.
4. Except for the dated endpoint observation above, this review checked repository source, not live Netlify, Railway, Discord, PayPal or authenticated Whop behavior.

Reviewed: 18 December 2026. Revisit entries whenever code or live status changes.
