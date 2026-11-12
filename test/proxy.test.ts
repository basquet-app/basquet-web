import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "@/proxy";

const send = (path: string) => proxy(new NextRequest(`https://basquet.test${path}`, { headers: { cookie: "privy-token=secret; other=1", authorization: "Bearer secret", "content-type": "text/plain" } }));
// Next lists the headers the onward request will carry; one that was deleted isn't in the list.
const forwarded = (path: string) => (send(path).headers.get("x-middleware-override-headers") ?? "").split(",");

describe("requests leaving for PostHog and Sentry", () => {
  it("drop our cookies and sign-in token, and keep the rest", () => {
    for (const path of ["/ingest/e/", "/ingest/static/array.js", "/monitoring"]) {
      expect(forwarded(path)).not.toContain("cookie");
      expect(forwarded(path)).not.toContain("authorization");
      expect(forwarded(path)).toContain("content-type");
      expect(send(path).headers.get("x-middleware-request-cookie")).toBeNull();
    }
  });

  it("leaves cookies alone on our own pages and API, and the proxy runs on the tunnel paths", () => {
    expect(forwarded("/portfolio")).toContain("cookie");
    expect(forwarded("/api/me")).toContain("cookie");
    expect(forwarded("/ingestion-notes")).toContain("cookie");
    const matcher = new RegExp(`^${config.matcher[0]}$`);
    expect(matcher.test("/ingest/e/")).toBe(true);
    expect(matcher.test("/monitoring")).toBe(true);
    expect(matcher.test("/_next/static/chunk.js")).toBe(false);
  });
});
