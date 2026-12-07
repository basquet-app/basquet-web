import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";
import { API_URL, SERVER_API_URL } from "./src/constants/env";
import { SECURITY_HEADERS } from "./src/constants/security-headers";

const api = new URL(API_URL);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Next refuses to fetch images from this machine; only local development, where the API is on localhost, needs it.
    dangerouslyAllowLocalIP: ["localhost", "127.0.0.1"].includes(api.hostname),
    remotePatterns: [
      { protocol: "https", hostname: "randomuser.me", pathname: "/api/portraits/**" },
      { protocol: "https", hostname: "api.coinbase.com", pathname: "/v1/tokenized-stocks/images/**" },
      { protocol: "https", hostname: "metadata.coinbase.com", pathname: "/equity_icons/**" },
      { protocol: "https", hostname: "pbs.twimg.com", pathname: "/profile_images/**" },
      // Uploaded profile photos, served by our own API.
      { protocol: api.protocol === "http:" ? "http" : "https", hostname: api.hostname, port: api.port, pathname: "/avatars/**" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  // There's no sign-in page: signing in is a dialog over any page, so old links land on Home.
  async redirects() {
    return [{ source: "/sign-in", destination: "/", permanent: false }];
  },
  // The browser calls the backend through /api on this origin, so the backend needs no CORS setup.
  // PostHog goes through /ingest too, so ad blockers don't drop events.
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${SERVER_API_URL}/:path*` },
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
  project: "basquet",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  tunnelRoute: "/monitoring",
  silent: !process.env.CI,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
});
