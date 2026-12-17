# Decisions and discrepancies

Keep proposals here until code, configuration and live checks establish shipped behavior.

## Open decisions

- A subscription redesign has discussed Max ?129, Ultra ?299, possible Hydra, and moving existing payers. No final tier table, migration policy or deployed checkout was verified in this review. Code still uses Free / Pro ?29 / Elite ?79 / Apex ?199.
- Additional sign-in beyond Discord has been considered. Current auth code configures Discord.
- A new dashboard reference with white accents has been requested. Visual acceptance of a deployed result remains separate.

## Source mismatches and release checks

1. [Bot product knowledge](../../web/lib/fortify-knowledge.ts) is served to Discord, separately from this vault. It still lists support@fortify-io.com and older assistant wording, while customer-facing pages use fortifyteam.io@gmail.com and the UI says Halo.
2. [Whop membership lookup](../../web/lib/whop.ts) still calls /v2/memberships. Its live compatibility and a real linked membership were not verified here. Assess the current provider API before claiming billing is healthy.
3. README and setup material may lag code or a proposal. Check [plans](../../web/lib/plans.ts), [tiers](../../web/lib/tiers.ts), [tool registry](../../web/lib/tools.ts), server gates and configured payment plans together.
4. This review inspected repository source, not live Netlify, Railway, Discord, PayPal or Whop environments.

Reviewed: 17 December 2026. Revisit entries whenever code or live status changes.

