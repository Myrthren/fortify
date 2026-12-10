import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";
import path from "node:path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Netlify exposes this at build time, not to Functions at runtime. Inlining
  // the canonical preview origin keeps Auth.js cookies on deploy-preview-N.
  env: { FORTIFY_PREVIEW_ORIGIN: process.env.CONTEXT === "deploy-preview" ? (process.env.DEPLOY_PRIME_URL ?? "") : "" },
  outputFileTracingRoot: path.resolve(__dirname),
  // Skip lint/type-check during prod build — we run these in CI separately.
  // Avoids spurious build failures on Netlify when CI environments differ.
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  // Mail libraries resolve modules dynamically at runtime, which webpack cannot
  // trace — bundling them produces a build that works locally and fails on
  // Netlify. Keep them external so they load from node_modules as written.
  serverExternalPackages: ["imapflow", "mailparser", "nodemailer"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.discordapp.com" }],
  },
};

export default withSentryConfig(nextConfig, {
  // Sentry organisation + project (set in env or here)
  org:     process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,

  // Only upload source maps if SENTRY_AUTH_TOKEN is set
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Suppress Sentry CLI output in build logs
  silent: true,

  // Disable source map upload if no auth token — avoids build failure
  sourcemaps: {
    disable: !process.env.SENTRY_AUTH_TOKEN,
  },

  // Don't auto-instrument vercel cron routes (we use netlify)
  autoInstrumentServerFunctions: false,
});
