import { describe, expect, it } from "vitest";
import { scrubGiftCode } from "@/lib/scrub-gift-code";

describe("scrubGiftCode", () => {
  it("cuts the code from a gift page and from a sign-in link that returns to it", () => {
    expect(scrubGiftCode("https://app.basquet.trade/gift/ABCDEFGHIJKLMNOPQRSTUVWXYZ?x=1")).toBe("https://app.basquet.trade/gift/[code]?x=1");
    expect(scrubGiftCode("/sign-in?next=%2Fgift%2FABCDEFGHIJKLMNOPQRSTUVWXYZ&a=b")).toBe("/sign-in?next=%2Fgift%2F[code]&a=b");
    expect(scrubGiftCode("/baskets/big-tech")).toBe("/baskets/big-tech");
  });
});
