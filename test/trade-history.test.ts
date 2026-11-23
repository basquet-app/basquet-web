import { describe, expect, it } from "vitest";
import { holdingGain } from "@/lib/holdings";
import { sellPicks, stockShare } from "@/lib/sell-stock";
import { allTrades, tradeMarks, tradesOf } from "@/lib/trade-marks";

// Chip Kings is sold out: it's only in the history, not the positions.
const history = {
  "chip-kings": [
    { day: "2026-11-10", side: "buy" as const },
    { day: "2026-11-12", side: "sell" as const },
  ],
  "coffee-and-code": [{ day: "2026-11-11", side: "buy" as const }],
};

describe("trade marks from the trade history", () => {
  it("keeps the marks of a basket you've sold out of", () => {
    const days = ["2026-11-10", "2026-11-11", "2026-11-12"];
    expect(tradeMarks(days, history["chip-kings"]).map((m) => m.label)).toEqual(["B", "S"]);
    expect(allTrades(history)).toHaveLength(3);
  });

  it("collects the trades of the baskets holding a stock, skipping ones never traded", () => {
    expect(tradesOf(history, ["chip-kings", "big-tech-seven"])).toEqual(history["chip-kings"]);
  });
});

describe("selling one stock", () => {
  it("allows up to that stock's share of the holding, rounded down to the cent", () => {
    expect(stockShare(40, 60)).toBe(24);
    expect(stockShare(10.01, 33)).toBe(3.3);
    expect(stockShare(0, 50)).toBe(0);
  });

  it("only offers quick amounts below what you hold", () => {
    expect(sellPicks(30)).toEqual([5, 25]);
    expect(sellPicks(4)).toEqual([]);
  });
});

describe("holding gain", () => {
  it("is up, down, or flat within half a cent", () => {
    expect(holdingGain({ value: 27.5, cost: 25 })).toEqual({ gain: 2.5, tone: "up" });
    expect(holdingGain({ value: 23, cost: 25 }).tone).toBe("down");
    expect(holdingGain({ value: 25.003, cost: 25 }).tone).toBe("flat");
  });
});
