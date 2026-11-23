import { describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { identify, resetAnalytics, scrubCapture, track } from "@/lib/observability/analytics";
import { dropClientErrors, isClientError, SENTRY_OPTIONS } from "@/lib/observability/sentry-options";

const capture = vi.fn();
vi.mock("posthog-js", () => ({ default: { init: vi.fn(), capture: (...a: unknown[]) => capture(...a), identify: vi.fn(), reset: vi.fn() } }));

describe("analytics without a key", () => {
  it("does nothing at all", () => {
    track("order_filled", { basketId: "b" });
    identify("did:privy:1");
    resetAnalytics();
    expect(capture).not.toHaveBeenCalled();
  });
});

describe("Sentry filter", () => {
  const event = { event_id: "1" } as Parameters<typeof dropClientErrors>[0];

  it("drops 4xx API errors", () => {
    expect(isClientError(new ApiError(403, "not_eligible", ""))).toBe(true);
    expect(dropClientErrors(event, { originalException: new ApiError(404, "not_found", "") })).toBeNull();
  });

  it("drops Next's prerender cancellations, which React already handles", () => {
    const cancel = new Error("During prerendering, `connection()` rejects when the prerender is complete.");
    expect(dropClientErrors(event, { originalException: cancel })).toBeNull();
  });

  it("keeps server errors and everything else", () => {
    expect(dropClientErrors(event, { originalException: new ApiError(500, "error", "") })).toEqual(event);
    expect(dropClientErrors(event, { originalException: new TypeError("x") })).toEqual(event);
  });
});

const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ234";

describe("gift codes never leave for Sentry or PostHog", () => {
  it("scrubs errors: URL, transaction, breadcrumbs and messages", () => {
    const sent = dropClientErrors(
      {
        event_id: "1",
        type: undefined,
        transaction: `/gift/${CODE}`,
        request: { url: `https://app.basquet.trade/gifts/${CODE}/claim` },
        breadcrumbs: [{ category: "fetch", data: { url: `/gifts/${CODE}` } }],
        exception: { values: [{ type: "Error", value: `No gift ${CODE}` }] },
      },
      { originalException: new Error("x") },
    );
    expect(JSON.stringify(sent)).not.toContain(CODE);
    expect(sent?.request?.url).toBe("https://app.basquet.trade/gifts/:code/claim");
  });

  it("scrubs breadcrumbs as they're added and spans in transactions", () => {
    const crumb = SENTRY_OPTIONS.beforeBreadcrumb({ category: "navigation", data: { from: "/", to: `/claim/${CODE}` } });
    expect(crumb.data?.to).toBe("/claim/:code");
    const tx = SENTRY_OPTIONS.beforeSendTransaction({ type: "transaction", transaction: `/gift/${CODE}`, spans: [{ description: `GET /gifts/${CODE}`, span_id: "s", trace_id: "t", start_timestamp: 0, data: {} }] });
    expect(JSON.stringify(tx)).not.toContain(CODE);
  });

  it("scrubs PostHog pageviews and properties", () => {
    const event = { uuid: "u", event: "$pageview", properties: { $current_url: `https://app.basquet.trade/gift/${CODE}`, $pathname: `/gift/${CODE}`, $referrer: `https://x.com/?next=%2Fgift%2F${CODE}`, note: "a@b.co" } };
    expect(scrubCapture(event)?.properties).toEqual({ $current_url: "https://app.basquet.trade/gift/:code", $pathname: "/gift/:code", $referrer: "https://x.com/?next=%2Fgift%2F:code", note: ":email" });
    expect(scrubCapture(null)).toBeNull();
  });
});
