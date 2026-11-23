import { describe, expect, it } from "vitest";
import { creatorFeeBpsFor, creatorFeeOf, feePercent } from "@/lib/creator-fee";

const basket = { curator: { name: "Leo", handle: "leo" }, creatorFee: { bps: 50 } };

describe("creator fee", () => {
  it("takes the maker's share out of a buy of someone else's basket", () => {
    expect(creatorFeeOf(basket, "nia", 20)).toEqual({ bps: 50, amount: 0.1, handle: "leo" });
    expect(creatorFeeOf(basket, null, 20)?.amount).toBe(0.1);
    expect(feePercent(50)).toBe("0.5%");
  });

  it("is nothing on your own basket or when the backend sends none", () => {
    expect(creatorFeeOf(basket, "leo", 20)).toBeNull();
    expect(creatorFeeBpsFor({ ...basket, creatorFee: null }, "nia")).toBe(0);
  });
});
