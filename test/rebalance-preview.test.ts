import { describe, expect, it } from "vitest";
import { formatUsd } from "@/lib/format";
import { driftBody, furthest, updateBody } from "@/lib/rebalance-copy";
import { describeTrades, rebalancePreview } from "@/lib/rebalance-preview";

const rows = [
  { ticker: "NVDA", actualBps: 6600, targetBps: 6000 },
  { ticker: "MU", actualBps: 3400, targetBps: 4000 },
];

describe("rebalance preview", () => {
  it("sells the excess over target and buys what is short, by how far short", () => {
    const trades = rebalancePreview(rows, 200);
    expect(trades).toEqual([
      { ticker: "NVDA", side: "sell", amount: expect.closeTo(12, 5) },
      { ticker: "MU", side: "buy", amount: expect.closeTo(12, 5) },
    ]);
    expect(describeTrades(trades, formatUsd)).toBe("sell about $12.00 of NVDA and buy about $12.00 of MU");
    expect(describeTrades(trades, formatUsd, true)).toBe("sold about $12.00 of NVDA and bought about $12.00 of MU");
  });

  it("trades nothing when no swap clears the $1 minimum", () => {
    expect(rebalancePreview(rows, 10)).toEqual([]);
  });

  it("sells all of a stock the new weights dropped, however small", () => {
    const dropped = [
      { ticker: "TSLA", actualBps: 500, targetBps: 0 },
      { ticker: "NVDA", actualBps: 9500, targetBps: 10_000 },
    ];
    expect(rebalancePreview(dropped, 10)).toEqual([
      { ticker: "TSLA", side: "sell", amount: 0.5 },
      { ticker: "NVDA", side: "buy", amount: 0.5 },
    ]);
  });
});

describe("rebalance copy", () => {
  it("names the stock that drifted most", () => {
    expect(furthest(rows)?.ticker).toBe("NVDA");
    expect(driftBody(rows)).toBe("Prices moved, so NVDA is 66% of your basket instead of 60%.");
    expect(furthest([])).toBeUndefined();
  });

  it("puts the maker's note first, then the stock that moved most against your mix", () => {
    const update = { weights: [], previous: [], note: "More memory", createdAt: "2026-11-16T00:00:00Z" };
    const next = [
      { ticker: "NVDA", actualBps: 6000, targetBps: 5000 },
      { ticker: "MU", actualBps: 4000, targetBps: 5000 },
    ];
    expect(updateBody(update, next)).toBe("The maker says: “More memory”. NVDA is now 50% of the basket. Yours is 60%. Your basket keeps its mix until you rebalance.");
    expect(updateBody({ ...update, note: null }, next)).toMatch(/^The maker changed the weights\. /);
  });
});
