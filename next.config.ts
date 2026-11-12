import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";
import { API_URL } from "./src/constants/env";
import { SECURITY_HEADERS } from "./src/constants/security-headers";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "randomuser.me", pathname: "/api/portraits/**" },
      { protocol: "https", hostname: "api.coinbase.com", pathname: "/v1/tokenized-stocks/images/**" },
      { protocol: "https", hostname: "metadata.coinbase.com", pathname: "/equity_icons/**" },
      { protocol: "https", hostname: "pbs.twimg.com", pathname: "/profile_images/**" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  // The browser calls the backend through /api on this origin, so the backend needs no CORS setup.
  // PostHog goes through /ingest too, so ad blockers don't drop events.
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${API_URL}/:path*` },
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  skipTrailingSlashRedirect: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Errors reach Sentry through /monitoring on this origin; source maps upload only when SENTRY_AUTH_TOKEN is set.
export default withSentryConfig(nextConfig, {
  org: "basquet",
  project: "basquet-web",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  tunnelRoute: "/monitoring",
  silent: !process.env.CI,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
});
