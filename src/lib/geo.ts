// Same rules as the backend's location gate (BLOCKED_COUNTRIES there too). The backend is the real check on every
// signed-in request; this one only decides which page to show, so nobody browses an app they can't use.
const DEFAULT_BLOCKED = "US,PR,VI,GU,AS,MP,UM,CU,IR,KP,SY,RU,BY";
// Cloudflare's codes for "unknown" and Tor.
const UNVERIFIABLE = new Set(["XX", "T1"]);

export const GEO_COUNTRY_HEADER = (process.env.GEO_COUNTRY_HEADER || "cf-ipcountry").toLowerCase();
export const GEO_SECRET_HEADER = "x-basquet-geo-secret";
// Cloudflare's header for the visitor's IP address.
export const CLIENT_IP_HEADER = "cf-connecting-ip";
export const GEO_PROXY_SECRET = process.env.GEO_PROXY_SECRET ?? "";

const blocked = new Set((process.env.BLOCKED_COUNTRIES || DEFAULT_BLOCKED).split(",").map((c) => c.trim().toUpperCase()).filter(Boolean));
const required = process.env.GEO_REQUIRED ? process.env.GEO_REQUIRED === "true" : process.env.NODE_ENV === "production";

export type GeoReason = "blocked" | "unknown";
export type Location = { country: string | null; allowed: boolean; reason: GeoReason | null };

export function locate(headers: Headers): Location {
  const raw = headers.get(GEO_COUNTRY_HEADER)?.trim().toUpperCase();
  const country = raw && /^[A-Z0-9]{2}$/.test(raw) && !UNVERIFIABLE.has(raw) ? raw : null;
  if (country && blocked.has(country)) return { country, allowed: false, reason: "blocked" };
  if (!country && required) return { country, allowed: false, reason: "unknown" };
  return { country, allowed: true, reason: null };
}

// The headers the backend needs to place this visitor: the edge's country, vouched for by our secret.
// The visitor's address goes too, so the backend's rate limit counts each visitor, not this server.
export function geoForwardHeaders(headers: Headers): Record<string, string> {
  const country = headers.get(GEO_COUNTRY_HEADER);
  const visitor = headers.get(CLIENT_IP_HEADER);
  return {
    ...(country ? { [GEO_COUNTRY_HEADER]: country } : {}),
    ...(visitor ? { [CLIENT_IP_HEADER]: visitor } : {}),
    ...(GEO_PROXY_SECRET ? { [GEO_SECRET_HEADER]: GEO_PROXY_SECRET } : {}),
  };
}
