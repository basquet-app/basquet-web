import { describe, expect, it } from "vitest";
import { holdingGain } from "@/lib/holdings";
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

describe("holding gain", () => {
  it("is up, down, or flat within half a cent", () => {
    expect(holdingGain({ value: 27.5, cost: 25 })).toEqual({ gain: 2.5, tone: "up" });
    expect(holdingGain({ value: 23, cost: 25 }).tone).toBe("down");
    expect(holdingGain({ value: 25.003, cost: 25 }).tone).toBe("flat");
  });
});
