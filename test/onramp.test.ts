import { describe, expect, it } from "vitest";
import { ApiError } from "@/api/client";
import { onrampError, onrampQuick } from "@/services/client/onramp";

describe("card deposits", () => {
  it("only offers quick amounts the card checkout accepts", () => {
    expect(onrampQuick(10_000)).toEqual([5, 25, 50, 100]);
    expect(onrampQuick(5)).toEqual([5]);
    expect(onrampQuick(3)).toEqual([3]);
    expect(onrampQuick(0)).toEqual([]);
  });

  it("passes on the backend's helpful messages and keeps the rest calm", () => {
    expect(onrampError(new ApiError(422, "above_maximum", "Card deposits are limited to $5 at a time."))).toBe("Card deposits are limited to $5 at a time.");
    expect(onrampError(new ApiError(503, "onramp_unavailable", "x"))).toBe("Adding funds by card isn’t available right now.");
    expect(onrampError(new ApiError(502, "onramp_failed", "x"))).toBe("Couldn’t start adding funds. Try again in a moment.");
    expect(onrampError(new TypeError("Failed to fetch"))).toBe("Couldn’t start adding funds. Try again in a moment.");
  });
});
