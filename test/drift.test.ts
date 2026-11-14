import { describe, expect, it } from "vitest";
import { pairsAgainst, pct } from "@/lib/drift";

describe("pairsAgainst", () => {
  it("lines today's mix up against new weights, keeping stocks from either side", () => {
    const now = [{ ticker: "NVDA", actualBps: 7000, targetBps: 6000 }, { ticker: "AMD", actualBps: 3000, targetBps: 4000 }];
    expect(pairsAgainst(now, [{ ticker: "AMD", weightBps: 5000 }, { ticker: "MU", weightBps: 5000 }])).toEqual([
      { ticker: "AMD", actualBps: 3000, targetBps: 5000 },
      { ticker: "MU", actualBps: 0, targetBps: 5000 },
      { ticker: "NVDA", actualBps: 7000, targetBps: 0 },
    ]);
  });
  it("rounds basis points to whole percents", () => {
    expect(pct(1249)).toBe("12%");
    expect(pct(1250)).toBe("13%");
  });
});
