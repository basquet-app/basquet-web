import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { SECURITY_HEADERS } from "@/constants/security-headers";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "@/proxy";

const send = (path: string) => proxy(new NextRequest(`https://basquet.test${path}`, { headers: { cookie: "privy-token=secret; other=1", authorization: "Bearer secret", "content-type": "text/plain", referer: "https://basquet.test/gifts/claim/private", "x-private": "secret" } }));
// Next lists the headers the onward request will carry; one that was deleted isn't in the list.
const forwarded = async (path: string) => ((await send(path)).headers.get("x-middleware-override-headers") ?? "").split(",");

describe("requests leaving for PostHog and Sentry", () => {
  it("forward only the telemetry content headers on every matched tunnel path", async () => {
    for (const path of ["/ingest/e/", "/ingest/static/array.js", "/InGeSt/static/icon.svg", "/MONITORING/image.png", "/monitoring"]) {
      expect(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: path })).toBe(true);
      expect(await forwarded(path)).toEqual(["content-type"]);
      expect(await forwarded(path)).not.toContain("cookie");
      expect(await forwarded(path)).not.toContain("authorization");
      expect(await forwarded(path)).toContain("content-type");
      expect((await send(path)).headers.get("x-middleware-request-cookie")).toBeNull();
    }
  });

  it("leaves cookies alone on our own pages and API, and the proxy runs on the tunnel paths", async () => {
    expect(await forwarded("/portfolio")).toContain("cookie");
    expect(await forwarded("/api/me")).toContain("cookie");
    expect(await forwarded("/ingestion-notes")).toContain("cookie");
    const matcher = { test: (url: string) => unstable_doesMiddlewareMatch({ config, nextConfig: {}, url }) };
    expect(SECURITY_HEADERS).toContainEqual({ key: "Referrer-Policy", value: "no-referrer" });
    expect(matcher.test("/ingest/e/")).toBe(true);
    expect(matcher.test("/monitoring")).toBe(true);
    expect(matcher.test("/_next/static/chunk.js")).toBe(false);
    expect(matcher.test("/.well-known/apple-app-site-association")).toBe(false);
  });
});

describe("link-preview crawlers", () => {
  const fromUs = (ua: string) => proxy(new NextRequest("https://basquet.test/baskets/big-tech", { headers: { "cf-ipcountry": "US", "user-agent": ua, rsc: "1" } }));

  it("reach public pages from a blocked country, so shared links unfurl on X", async () => {
    expect((await fromUs("Twitterbot/1.0")).status).not.toBe(451);
    expect((await fromUs("Mozilla/5.0 (Macintosh) Safari/605")).status).toBe(451);
  });
});
