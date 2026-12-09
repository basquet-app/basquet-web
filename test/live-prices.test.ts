import { describe, expect, it } from "vitest";
import { toQuotes } from "@/components/session/LivePricesProvider";

describe("live prices", () => {
  it("turn a price update into a quote per ticker", () => {
    expect(toQuotes([{ ticker: "NVDA", name: "NVIDIA", price: "159.85", change: 1.91 }])).toEqual({ NVDA: { price: 159.85, change: 1.91, name: "NVIDIA" } });
  });
});
