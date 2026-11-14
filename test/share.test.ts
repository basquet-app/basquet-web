import { describe, expect, it } from "vitest";
import { basketShareText, xIntentUrl } from "@/lib/share";

describe("Share to X", () => {
  it("opens X's composer with the text and link encoded", () => {
    const url = new URL(xIntentUrl("Chip Kings & more", "https://basquet.trade/baskets/chip-kings"));
    expect(url.origin + url.pathname).toBe("https://x.com/intent/post");
    expect(url.searchParams.get("text")).toBe("Chip Kings & more");
    expect(url.searchParams.get("url")).toBe("https://basquet.trade/baskets/chip-kings");
  });

  it("says what's in a basket without promising returns", () => {
    for (const action of ["own", "sold", "look"] as const) {
      expect(basketShareText("Chip Kings", 2, action)).not.toMatch(/return|profit|gain|%/i);
    }
  });
});
