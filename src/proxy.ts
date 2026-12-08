import { NextResponse, type NextRequest } from "next/server";
import { GEO_SECRET_HEADER, geoForwardHeaders, locate } from "@/lib/geo";

const UNAVAILABLE = "/unavailable";

// Every page and API call passes through here. From a blocked or unverifiable location, pages show /unavailable instead.
// Allowed requests carry the geo secret onward, so the /api rewrite reaches the backend with a country it can trust.
// PostHog (/ingest) and Sentry (/monitoring) are reached through this origin, so the browser attaches our cookies, the sign-in
// token among them. Neither service needs them, so they are dropped before the request leaves us.
const THIRD_PARTY = /^\/(ingest|monitoring)(\/|$)/i;

function withoutCredentials(request: NextRequest) {
  const headers = new Headers();
  for (const name of ["accept", "content-type", "content-encoding"]) {
    const value = request.headers.get(name);
    if (value !== null) headers.set(name, value);
  }
  return NextResponse.next({ request: { headers } });
}

// A page can't choose its status and a rewrite keeps 200, so for a full page load the page is fetched from this same server
// and sent with 451, the status for "unavailable for legal reasons". In-app navigations (RSC) and any failure keep the rewrite.
async function unavailable(request: NextRequest, url: URL) {
  const rewrite = () => NextResponse.rewrite(url, { status: 451 });
  if (request.headers.has("rsc") || request.headers.get("sec-fetch-dest") === "empty") return rewrite();
  try {
    const local = new URL(`${url.pathname}${url.search}`, `http://127.0.0.1:${process.env.PORT ?? request.nextUrl.port ?? 3000}`);
    const page = await fetch(local, { headers: { accept: "text/html" }, cache: "no-store" });
    if (!page.ok) return rewrite();
    return new NextResponse(page.body, { status: 451, headers: { "content-type": page.headers.get("content-type") ?? "text/html; charset=utf-8" } });
  } catch {
    return rewrite();
  }
}

// Link-preview crawlers (X's is in the US) read the page tags and card image to unfurl a shared link. They can't sign in, and
// the backend refuses blocked countries on every signed-in call, so letting them see public pages opens nothing to trade.
const PREVIEW_BOT = /Twitterbot|facebookexternalhit|LinkedInBot|Slackbot|Discordbot|TelegramBot|WhatsApp|Applebot|redditbot/i;
const isPreviewBot = (request: NextRequest) => request.method === "GET" && PREVIEW_BOT.test(request.headers.get("user-agent") ?? "");

export async function proxy(request: NextRequest) {
  if (THIRD_PARTY.test(request.nextUrl.pathname)) return withoutCredentials(request);
  const where = locate(request.headers);
  const { pathname } = request.nextUrl;
  const isApi = pathname.startsWith("/api/");

  if (!where.allowed && !isApi && pathname !== UNAVAILABLE && !isPreviewBot(request)) {
    const url = request.nextUrl.clone();
    url.pathname = UNAVAILABLE;
    url.search = new URLSearchParams({ reason: where.reason ?? "unknown", ...(where.country ? { country: where.country } : {}) }).toString();
    return unavailable(request, url);
  }

  // Never pass on a secret the visitor sent; only ours.
  const headers = new Headers(request.headers);
  headers.delete(GEO_SECRET_HEADER);
  for (const [name, value] of Object.entries(geoForwardHeaders(request.headers))) headers.set(name, value);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Skip Next's own files, static assets and /.well-known (Apple's link check). Analytics and error tunnels do pass through, to have their cookies removed.
  matcher: ["/:tunnel([iI][nN][gG][eE][sS][tT]|[mM][oO][nN][iI][tT][oO][rR][iI][nN][gG])/:path*", "/((?!_next/static|_next/image|\\.well-known|favicon.ico|icon.svg|apple-icon.png|manifest.webmanifest|.*\\.(?:png|jpg|svg|webp|ico)$).*)"],
};
