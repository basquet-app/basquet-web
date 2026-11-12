import { NextResponse, type NextRequest } from "next/server";
import { GEO_SECRET_HEADER, geoForwardHeaders, locate } from "@/lib/geo";

const UNAVAILABLE = "/unavailable";

// Every page and API call passes through here. From a blocked or unverifiable location, pages show /unavailable instead.
// Allowed requests carry the geo secret onward, so the /api rewrite reaches the backend with a country it can trust.
// PostHog (/ingest) and Sentry (/monitoring) are reached through this origin, so the browser attaches our cookies, the sign-in
// token among them. Neither service needs them, so they are dropped before the request leaves us.
const THIRD_PARTY = /^\/(ingest|monitoring)(\/|$)/;

function withoutCredentials(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.delete("cookie");
  headers.delete("authorization");
  return NextResponse.next({ request: { headers } });
}

export function proxy(request: NextRequest) {
  if (THIRD_PARTY.test(request.nextUrl.pathname)) return withoutCredentials(request);
  const where = locate(request.headers);
  const { pathname } = request.nextUrl;
  const isApi = pathname.startsWith("/api/");

  if (!where.allowed && !isApi && pathname !== UNAVAILABLE) {
    const url = request.nextUrl.clone();
    url.pathname = UNAVAILABLE;
    url.search = new URLSearchParams({ reason: where.reason ?? "unknown", ...(where.country ? { country: where.country } : {}) }).toString();
    return NextResponse.rewrite(url, { status: 451 });
  }

  // Never pass on a secret the visitor sent; only ours.
  const headers = new Headers(request.headers);
  headers.delete(GEO_SECRET_HEADER);
  for (const [name, value] of Object.entries(geoForwardHeaders(request.headers))) headers.set(name, value);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Skip Next's own files and static assets. Analytics and error tunnels do pass through, to have their cookies removed.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|manifest.webmanifest|.*\\.(?:png|jpg|svg|webp|ico)$).*)"],
};
