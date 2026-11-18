import { describe, expect, it } from "vitest";
import { addToDraft, removeFromDraft, setWeight, toWeights } from "@/features/builder/draft";

// The same cases as the app's builder test, so a basket's weights edit the same on web and phone.
describe("draft weights", () => {
  it("rounds to whole percents that add up to 100", () => {
    const thirds = toWeights([{ label: "A", weight: 10 }, { label: "B", weight: 10 }, { label: "C", weight: 10 }]);
    expect(thirds.map((w) => w.weight)).toEqual([34, 33, 33]);
    const odd = toWeights([{ label: "A", weight: 35 }, { label: "B", weight: 25 }, { label: "C", weight: 20 }, { label: "D", weight: 20 }, { label: "E", weight: 10 }]);
    expect(odd.reduce((s, w) => s + w.weight, 0)).toBe(100);
  });

  it("sets any whole weight exactly and the others share the rest", () => {
    const three = [{ label: "A", weight: 50 }, { label: "B", weight: 30 }, { label: "C", weight: 20 }];
    expect(setWeight(three, "A", 37).map((i) => i.weight)).toEqual([37, 38, 25]);
    expect(setWeight(three, "B", 31).map((i) => i.weight)).toEqual([49, 31, 20]);
    // Never more than leaves 1% for each other stock, never under 1%.
    expect(setWeight(three, "A", 100).map((i) => i.weight)).toEqual([98, 1, 1]);
    expect(setWeight(three, "A", 0)[0].weight).toBe(1);
  });

  it("gives a new stock an equal share and keeps the total at 100 when one leaves", () => {
    const stock = (ticker: string) => ({ ticker, name: ticker, price: 1, change: 0, color: 1 as const });
    const two = addToDraft(addToDraft([], stock("NVDA")), stock("MU"));
    expect(two.map((i) => i.weight)).toEqual([50, 50]);
    const three = addToDraft(two, stock("AMD"));
    expect(three.map((i) => i.weight).reduce((a, b) => a + b, 0)).toBe(100);
    // The others keep their proportions (34 : 33), still adding up to 100.
    expect(removeFromDraft(three, "AMD").map((i) => i.weight)).toEqual([51, 49]);
  });
});
