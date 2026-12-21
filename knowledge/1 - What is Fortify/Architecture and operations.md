# Architecture and operations

| Part | Implementation |
| --- | --- |
| Web | Next.js 15, React 19, TypeScript, Tailwind in web/app, web/components and web/lib; Netlify |
| Bot | discord.js 14, TypeScript in bot/src; Railway starts source with npx tsx src/index.ts |
| Data | Supabase Postgres; shared Prisma models for accounts, subscriptions, credits, businesses, leads, workspaces and usage |
| Auth | Auth.js database sessions with Discord provider and stable production callback proxy |
| Billing | PayPal subscriptions and linked Whop memberships can grant tiers; provider ownership affects reconciliation |
| AI | OpenRouter text/vision, separate OpenAI image API; shared member allowance across web and bot |
| Other services | Brave, Resend, Cloudflare R2, Sentry and optional connected commerce/social tools |

Current coded prices are Free £0, Pro £29, Elite £79, Apex £199 monthly. Paid monthly credits are 500 / 1,500 / 5,000; Free receives 100 starter credits. Included weekly Claude allowances are £2 / £4 / £10 for paid tiers, resetting Monday 00:00 UTC. Alternative models still cost money. Tool credits settle separately after usable validated output.

The web build generates Prisma Client and runs focused schema preparation before Next compilation. Netlify scheduled functions call authenticated cron APIs; the Railway bot deploy is separate. The bot fetches /api/bot/knowledge from the web app and caches it for about 30 minutes. That endpoint reads web/lib/fortify-knowledge.ts: **this vault does not automatically feed the bot**. The update-log bot listens for signed GitHub push webhooks and groups changes into Discord announcements.

A build, unit test or OAuth redirect does not prove live payment, callback, role assignment or provider behavior. Verify those paths with a controlled account after relevant releases.

**Update log (21 December 2026):** the bot does not announce "vault backup" commits or commits that only change knowledge/. Released to `main`. Announcements already posted stay as they are.

Sources: [README](../../README.md), [web package](../../web/package.json), [Railway config](../../bot/railway.json), [auth](../../web/auth.ts), [AI routing](../../OPENROUTER.md), [bot knowledge](../../web/lib/fortify-knowledge.ts), [update log](../../bot/src/lib/update-log.ts).
Reviewed against source: 17 December 2026. Deployment not checked.

