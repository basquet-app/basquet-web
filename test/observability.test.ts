import { describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { identify, resetAnalytics, track } from "@/lib/observability/analytics";
import { dropClientErrors, isClientError } from "@/lib/observability/sentry-options";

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
    expect(dropClientErrors(event, { originalException: new ApiError(500, "error", "") })).toBe(event);
    expect(dropClientErrors(event, { originalException: new TypeError("x") })).toBe(event);
  });
});
