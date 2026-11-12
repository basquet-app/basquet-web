// Privy's embedded wallet runs in an iframe from auth.privy.io; this policy follows Privy's CSP guidance and adds only what
// Basquet loads: stock logos from Coinbase, demo portraits and X avatars. The API, PostHog and Sentry go through this origin.
const PRIVY_FRAMES = "https://auth.privy.io https://verify.walletconnect.com https://verify.walletconnect.org";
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
  `connect-src 'self' https://auth.privy.io wss://relay.walletconnect.com wss://relay.walletconnect.org wss://www.walletlink.org https://*.rpc.privy.systems https://explorer-api.walletconnect.com${dev ? " ws://localhost:* http://localhost:*" : ""}`,
  "worker-src 'self' blob:",
  "manifest-src 'self'",
].join("; ");

export const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];
