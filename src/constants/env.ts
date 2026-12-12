// Public config, read once; empty Privy ID means sign-in isn't set up on this machine.
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000").replace(/\/$/, "");
// Where this server reaches the backend: the host's private network when one is set (no trip out to the public address and
// back), the public address otherwise. Server-side only; browsers go through /api below.
export const SERVER_API_URL = (process.env.API_INTERNAL_URL || API_URL).replace(/\/$/, "");
export const PRIVY_APP_ID = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "";
// Local design work only: signs in as this seeded demo person (e.g. niabuilds) against a backend with ENABLE_DEV_AUTH; never in a production build.
export const DEV_ACCOUNT = process.env.NODE_ENV === "production" ? "" : (process.env.NEXT_PUBLIC_DEV_ACCOUNT ?? "");
export const PRIVY_CLIENT_ID = process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID ?? "";
// The key quorum people add to their wallet so Basquet can place their trades (Privy dashboard, Authorization keys).
// Empty while trades are simulated: then nobody is asked to turn trading on.
export const PRIVY_SIGNER_ID = process.env.NEXT_PUBLIC_PRIVY_SIGNER_ID ?? "";
// The Privy policy that limits that key to swaps on the Aerodrome routers and capped USDC sends (backend: npm run privy:policy).
// Without it the key would be added unrestricted, so trading refuses to turn on (see basquet-signer.ts).
export const PRIVY_POLICY_ID = process.env.NEXT_PUBLIC_PRIVY_POLICY_ID ?? "";
// The web app's own address: share links and preview images point here.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100").replace(/\/$/, "");
// The marketing site: legal pages, and where you land after deleting your account.
export const LANDING_URL = (process.env.NEXT_PUBLIC_LANDING_URL || "https://basquet.trade").replace(/\/$/, "");
// Where people get the iPhone app: the TestFlight beta until it is on the App Store.
export const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL || "https://testflight.apple.com/join/qjH9WjCV";
export const PRIVACY_URL = `${LANDING_URL}/privacy`;
export const TERMS_URL = `${LANDING_URL}/terms`;

// The browser talks to the backend through this same-origin rewrite (next.config.ts), so no CORS is needed.
export const BROWSER_API_BASE = "/api";

// Privy mirrors the access token into this cookie (or sets it HttpOnly when that setting is on).
export const PRIVY_TOKEN_COOKIE = "privy-token";
// Privy keeps this while a session can be renewed, even after the access token above has expired.
export const PRIVY_SESSION_COOKIE = "privy-session";

// Observability: each is off when its key is unset.
export const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN ?? "";
export const APP_ENV = process.env.NEXT_PUBLIC_APP_ENV || "development";
export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "";
// Same-origin by default (the /ingest rewrite), so ad blockers don't drop events.
export const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "/ingest";
