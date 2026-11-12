import { NextResponse, type NextRequest } from "next/server";
import { GEO_SECRET_HEADER, geoForwardHeaders, locate } from "@/lib/geo";

const UNAVAILABLE = "/unavailable";

// Every page and API call passes through here. From a blocked or unverifiable location, pages show /unavailable instead.
// Allowed requests carry the geo secret onward, so the /api rewrite reaches the backend with a country it can trust.
export function proxy(request: NextRequest) {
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
  // Skip Next's own files, analytics and error tunnels, and static assets.
  matcher: ["/((?!_next/static|_next/image|ingest|monitoring|favicon.ico|icon.svg|apple-icon.png|manifest.webmanifest|.*\\.(?:png|jpg|svg|webp|ico)$).*)"],
};
