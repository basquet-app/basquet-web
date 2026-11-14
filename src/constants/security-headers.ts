// Privy runs from our custom auth domain (privy.basquet.trade) with auth.privy.io as its fallback; this policy follows Privy's CSP guidance and adds only what
// Basquet loads: stock logos from Coinbase, demo portraits and X avatars. The API, PostHog and Sentry go through this origin.
const PRIVY = "https://privy.basquet.trade https://auth.privy.io";
const PRIVY_FRAMES = `${PRIVY} https://verify.walletconnect.com https://verify.walletconnect.org`;
const dev = process.env.NODE_ENV !== "production";

const CSP = [
  "default-src 'self'",
  // Next's inline bootstrap scripts need 'unsafe-inline'; dev also needs eval for fast refresh.
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://api.coinbase.com https://metadata.coinbase.com https://randomuser.me https://pbs.twimg.com",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Nobody may frame Basquet (clickjacking); X-Frame-Options says the same to older browsers.
  "frame-ancestors 'none'",
  `child-src ${PRIVY_FRAMES}`,
  `frame-src ${PRIVY_FRAMES} https://challenges.cloudflare.com`,
  `connect-src 'self' ${PRIVY} wss://relay.walletconnect.com wss://relay.walletconnect.org wss://www.walletlink.org https://*.rpc.privy.systems https://explorer-api.walletconnect.com${dev ? " ws://localhost:* http://localhost:*" : ""}`,
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  // Anything still asked for over http is fetched over https instead (production only: local dev is http).
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

export const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Browsers that have seen this once refuse plain http for two years, subdomains included.
  ...(dev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]),
  // Basquet uses none of these; the profile photo picker is a file input, not the camera API.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  // Other sites can't keep a handle on a Basquet window; our own popups (linking X through Privy) still can talk back.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];
