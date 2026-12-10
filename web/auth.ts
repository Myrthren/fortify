import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { db } from "@/lib/db";
import { TIER_LIMITS } from "@/lib/tiers";
import type { Tier } from "@prisma/client";

function authErrorSummary(error: Error) {
  const authError = error as Error & {
    type?: string;
    cause?: { err?: Error & { code?: string; meta?: unknown } };
  };
  const cause = authError.cause?.err;

  return {
    type: authError.type ?? authError.name,
    message: authError.message,
    cause: cause
      ? {
          name: cause.name,
          code: cause.code,
          message: cause.message,
          meta: cause.meta,
        }
      : undefined,
  };
}

// Netlify's serverless request URL can use its immutable deploy-id hostname,
// even when the visitor opened deploy-preview-N. Auth.js must return to the
// canonical preview host so its state and session cookies match the browser.
// next.config.ts inlines this non-secret origin from DEPLOY_PRIME_URL at build.
const previewOrigin = process.env.FORTIFY_PREVIEW_ORIGIN;
if (previewOrigin && /^https:\/\/deploy-preview-\d+--fortify-io\.netlify\.app$/.test(previewOrigin)) {
  process.env.AUTH_URL = previewOrigin;
} else {
  // In production, Auth.js infers the public host from trusted proxy headers.
  delete process.env.AUTH_URL;
}
delete process.env.NEXTAUTH_URL;

// ── Lazy ban expiry ────────────────────────────────────────────────────────────
// Only runs when the user is currently flagged as banned.
// Checks if any timed bans have expired and lifts them in the background.
async function liftExpiredBans(userId: string) {
  const now = new Date();
  const expired = await db.banRecord.findMany({
    where: { userId, unbannedAt: null, permanent: false, expiresAt: { lte: now } },
    select: { id: true },
  });
  if (!expired.length) return;

  await db.banRecord.updateMany({
    where: { id: { in: expired.map((b) => b.id) } },
    data: { unbannedAt: now },
  });

  const remaining = await db.banRecord.findMany({
    where: { userId, unbannedAt: null },
  });
  await db.user.update({
    where: { id: userId },
    data: {
      softwareBanned: remaining.some((b) => b.type === "SOFTWARE"),
      platformBanned: remaining.some((b) => b.type === "PLATFORM" || b.type === "SOFTWARE"),
    },
  });
}

// ── Lazy monthly credit top-up ─────────────────────────────────────────────────
// Only runs when the calendar month differs from creditsResetAt.
// DB-level re-check prevents double-crediting from concurrent requests.
async function topUpCreditsIfDue(userId: string, tier: Tier, now: Date) {
  const monthly = TIER_LIMITS[tier]?.monthlyCredits;
  if (!monthly) return;

  const fresh = await db.user.findUnique({
    where: { id: userId },
    select: { creditsResetAt: true, subscription: { select: { status: true } } },
  });
  if (!fresh || fresh.subscription?.status !== "ACTIVE") return;

  const lastReset = fresh.creditsResetAt;
  const isDifferentMonth =
    !lastReset ||
    lastReset.getUTCMonth() !== now.getUTCMonth() ||
    lastReset.getUTCFullYear() !== now.getUTCFullYear();

  if (!isDifferentMonth) return;

  await db.$transaction([
    db.user.update({
      where: { id: userId },
      data: { credits: { increment: monthly }, creditsResetAt: now },
    }),
    db.creditTransaction.create({
      data: { userId, amount: monthly, source: `monthly_${tier.toLowerCase()}` },
    }),
  ]);
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  // Netlify terminates TLS and forwards the public host. Auth.js otherwise
  // rejects the callback host as untrusted and redirects to ?error=Configuration.
  trustHost: true,
  // The stable production callback proxies the OAuth response back to the
  // preview that initiated it. Production and previews must share AUTH_SECRET.
  redirectProxyUrl: process.env.NODE_ENV === "production" ? "https://fortify-io.com/api/auth" : undefined,
  secret: process.env.AUTH_SECRET,
  logger: {
    // Auth.js otherwise emits only a generic Configuration redirect on
    // serverless callbacks. Keep this deliberately narrow: no profiles,
    // tokens, cookies, or request metadata are logged.
    error(error) {
      console.error("[auth][error]", JSON.stringify(authErrorSummary(error)));
    },
  },
  adapter: PrismaAdapter(db),
  session: { strategy: "database" },
  providers: [
    Discord({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
      // Discord includes its RFC 9207 issuer in authorization responses.
      // Auth.js otherwise compares it with its generic OAuth fallback issuer
      // and rejects an otherwise valid callback as OAUTH_INVALID_RESPONSE.
      issuer: "https://discord.com",
      authorization: { params: { scope: "identify email" } },
    }),
  ],
  pages: { signIn: "/login", error: "/auth/error" },
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        (session.user as any).id = user.id;
        (session.user as any).tier = (user as any).tier;
        (session.user as any).discordId = (user as any).discordId;
      }

      const u = user as any;
      const now = new Date();

      // Lazy ban expiry — only hits DB if user is currently marked as banned
      if (u.softwareBanned || u.platformBanned) {
        liftExpiredBans(user.id).catch(() => {});
      }

      // Lazy monthly credits — only hits DB if month has rolled over
      const tier = u.tier as Tier;
      if (tier && tier !== "FREE") {
        const resetAt = u.creditsResetAt as Date | null;
        const isDifferentMonth =
          !resetAt ||
          resetAt.getUTCMonth() !== now.getUTCMonth() ||
          resetAt.getUTCFullYear() !== now.getUTCFullYear();

        if (isDifferentMonth) {
          topUpCreditsIfDue(user.id, tier, now).catch(() => {});
        }
      }

      return session;
    },
  },
  events: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "discord" && account.providerAccountId) {
        const avatarHash = (profile as any)?.avatar;
        const avatarUrl = avatarHash
          ? `https://cdn.discordapp.com/avatars/${account.providerAccountId}/${avatarHash}.${avatarHash.startsWith("a_") ? "gif" : "png"}?size=128`
          : null;

        try {
          await db.user.update({
            where: { id: user.id },
            data: {
              discordId: account.providerAccountId,
              ...(avatarUrl ? { avatarUrl, image: avatarUrl } : {}),
            },
          });
        } catch (error) {
          // Profile enrichment is best-effort and must never invalidate an
          // otherwise successful OAuth login.
          const err = error as Error & { code?: string };
          console.error("[auth][discord-profile-sync]", JSON.stringify({
            name: err.name,
            code: err.code,
            message: err.message,
          }));
        }
      }
    },
  },
});
