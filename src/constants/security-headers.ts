// Privy runs from our custom auth domain (privy.basquet.trade) with auth.privy.io as its fallback; this policy follows Privy's CSP guidance and adds only what
// Basquet loads: stock logos from Coinbase, demo portraits and X avatars. The API, PostHog and Sentry go through this origin.
const PRIVY = "https://privy.basquet.trade https://auth.privy.io";
const PRIVY_FRAMES = `${PRIVY} https://verify.walletconnect.com https://verify.walletconnect.org`;
// Card, Apple Pay and Google Pay funding (Deposit): Privy embeds Stripe's crypto onramp, whose UI is a crypto.link.com frame,
// and reads MoonPay quotes; MoonPay itself opens in its own window. Domains are Stripe's published CSP list for Stripe.js,
// Link and the embedded crypto onramp.
const STRIPE_SCRIPTS = "https://js.stripe.com https://*.js.stripe.com https://crypto-js.stripe.com";
const STRIPE_FRAMES = "https://js.stripe.com https://*.js.stripe.com https://hooks.stripe.com https://crypto.link.com https://link.com https://*.link.com";
// google.com/pay is where the browser checks whether Google Pay is available.
const ONRAMP_CONNECT = "https://api.stripe.com https://crypto.link.com https://link.com https://*.link.com https://api.moonpay.com https://google.com https://pay.google.com";
const dev = process.env.NODE_ENV !== "production";

const CSP = [
  "default-src 'self'",
  // Next's inline bootstrap scripts need 'unsafe-inline'; dev also needs eval for fast refresh.
  // Cloudflare injects its Web Analytics beacon into every page it serves; it reports back to cloudflareinsights.com.
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://static.cloudflareinsights.com ${STRIPE_SCRIPTS}${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://api.coinbase.com https://metadata.coinbase.com https://randomuser.me https://pbs.twimg.com https://*.stripe.com https://*.link.com",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Nobody may frame Basquet (clickjacking); X-Frame-Options says the same to older browsers.
  "frame-ancestors 'none'",
  `child-src ${PRIVY_FRAMES} ${STRIPE_FRAMES}`,
  `frame-src ${PRIVY_FRAMES} https://challenges.cloudflare.com ${STRIPE_FRAMES}`,
  `connect-src 'self' ${PRIVY} wss://relay.walletconnect.com wss://relay.walletconnect.org wss://www.walletlink.org https://*.rpc.privy.systems https://explorer-api.walletconnect.com https://cloudflareinsights.com ${ONRAMP_CONNECT}${dev ? " ws://localhost:* http://localhost:*" : ""}`,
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
  // Basquet uses none of these (the profile photo picker is a file input, not the camera API), except payment: Apple Pay and
  // Google Pay inside Stripe's onramp frames on Deposit.
  { key: "Permissions-Policy", value: 'camera=(), microphone=(), geolocation=(), payment=(self "https://js.stripe.com" "https://crypto.link.com"), usb=(), browsing-topics=()' },
  // Other sites can't keep a handle on a Basquet window; our own popups (linking X through Privy) still can talk back.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];
