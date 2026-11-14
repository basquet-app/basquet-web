import { describe, expect, it } from "vitest";
import { toSentGifts } from "@/api/gift-mappers";
import type { GiftDto } from "@/api/types";
import { basketShareText, giftShareText, isEmailRecipient, xIntentUrl } from "@/lib/share";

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

  it("never puts the address of a gift sent by email in a post", () => {
    expect(isEmailRecipient("nia@example.com")).toBe(true);
    expect(isEmailRecipient("@nia")).toBe(false);
    expect(giftShareText("nia@example.com", "$5", "Big Tech")).not.toContain("nia@");
  });

  it("shows the sender the address an email gift went to", () => {
    const dto: GiftDto = { id: "g", code: "C", from: null, to: null, toEmail: "nia@example.com", amount: "5.00", basketId: "big-tech", basketName: "Big Tech", message: null, status: "pending", expiresAt: "2026-12-15T00:00:00Z", createdAt: "2026-11-15T00:00:00Z", orderId: null };
    expect(toSentGifts([dto], [])[0]).toMatchObject({ toEmail: "nia@example.com", to: { name: "nia@example.com", handle: "" } });
  });
});
