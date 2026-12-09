# Discord authentication on Netlify deploy previews

Auth.js v5 infers each deployment's origin from its request headers. Keep `trustHost: true` in `web/auth.ts`; do not pin `AUTH_URL` or `NEXTAUTH_URL` to a deploy-preview URL in Netlify. The auth module clears those legacy values because a stale preview value sent preview 30's Discord sign-in back to preview 10.

Fortify uses `https://fortify-io.com/api/auth` as Auth.js's stable redirect proxy. Discord should register `https://fortify-io.com/api/auth/callback/discord` as an OAuth redirect URI. The production deployment must contain this proxy configuration before a preview can complete sign-in. Production and deploy previews must receive the **same** `AUTH_SECRET`; keep the secret in Netlify's private environment settings, available to Functions in both contexts. The Discord client ID and secret must also be available in both contexts.

After changing any Netlify environment scope or value, redeploy both production and the preview. Netlify snapshots environment variables when it deploys. Do not copy secrets into GitHub or issue comments.

Verification:
1. From a fresh preview login, choose Discord. Its authorization URL must use `redirect_uri=https://fortify-io.com/api/auth/callback/discord` rather than any preview URL.
2. Complete the Discord authorization. The stable callback should redirect back to the same preview that started sign-in, and `/dashboard` should load with that preview's session cookie.
3. Repeat from a different preview number to rule out a pinned origin. Check Netlify function logs for `[auth][error]` if either callback fails; the logger omits tokens and profiles.

A successful Netlify build or a successful redirect to Discord alone does not prove the callback and session work.
