// Public config, read once; empty Privy ID means sign-in isn't set up on this machine.
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000").replace(/\/$/, "");
export const PRIVY_APP_ID = process.env.NEXT_PUBLIC_PRIVY_APP_ID ?? "";
export const PRIVY_CLIENT_ID = process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID ?? "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100").replace(/\/$/, "");

// The browser talks to the backend through this same-origin rewrite (next.config.ts), so no CORS is needed.
export const BROWSER_API_BASE = "/api";

// Privy mirrors the access token into this cookie (or sets it HttpOnly when that setting is on).
export const PRIVY_TOKEN_COOKIE = "privy-token";
