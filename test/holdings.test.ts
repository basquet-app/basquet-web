import { describe, expect, it } from "vitest";
import { BASKETS } from "@/data/baskets";
import { countStocks } from "@/lib/holdings";
import { gainFromReturn } from "@/lib/returns";
import { colorAt, stockColor } from "@/lib/stock-color";

describe("holdings maths", () => {
  it("backs the gain out of today's value and the return", () => {
    // $150 after +50% means $50 was gained on $100.
    expect(gainFromReturn(150, 50)).toBeCloseTo(50);
    expect(gainFromReturn(80, -20)).toBeCloseTo(-20);
  });

  it("counts stocks shared between baskets once", () => {
    const [a, b] = BASKETS;
    const shared = new Set([...a!.allocation, ...b!.allocation].map((x) => x.label)).size;
    expect(countStocks([a!, b!])).toBe(shared);
    expect(countStocks([a!, a!])).toBe(a!.allocation.length);
  });
});

describe("stock colours", () => {
  it("cycles six colours by position unless one is set", () => {
    expect(colorAt(0)).toBe(1);
    expect(colorAt(6)).toBe(1);
    expect(colorAt(2, "other")).toBe("other");
  });

  it("gives a ticker the same colour every time", () => {
    expect(stockColor("NVDA")).toBe(stockColor("NVDA"));
    expect(stockColor("NVDA", 3)).toBe(3);
    expect(stockColor("NVDA", "other")).toBe("other");
  });
});
