import { describe, expect, it } from "vitest";
import { profileEmpty } from "@/features/people/profile-empty";
import { toExposure } from "@/lib/exposure";
import { pickMovers } from "@/lib/movers";
import type { Stock } from "@/types/stock";

const stock = (ticker: string, change: number): Stock => ({ ticker, name: ticker, price: 100, change, color: 1 });

describe("today's movers", () => {
  it("lists each stock once, biggest swing first, up to the limit", () => {
    const movers = pickMovers([stock("NVDA", 2.3), stock("MU", -4.1), stock("NVDA", 2.3), stock("AAPL", 0.2), stock("TSLA", -1.6), stock("MSFT", 0.6)], 4);
    expect(movers.map((s) => s.ticker)).toEqual(["MU", "NVDA", "TSLA", "MSFT"]);
  });

  it("is empty with no baskets", () => {
    expect(pickMovers([])).toEqual([]);
  });
});

describe("exposure by stock", () => {
  it("keeps the five biggest and folds the rest into Other", () => {
    const rows = ["A", "B", "C", "D", "E", "F", "G"].map((ticker, i) => ({ ticker, weight: 20 - i * 2 }));
    const items = toExposure(rows);
    expect(items.map((i) => i.label)).toEqual(["A", "B", "C", "D", "E", "Other"]);
    expect(items[5]).toMatchObject({ weight: 18, color: "other" });
  });
});

describe("profile empty states", () => {
  it("nudges you to act on your own profile", () => {
    expect(profileEmpty("Posts", true, "Nia").action?.label).toBe("Find a basket");
    expect(profileEmpty("Created", true, "Nia").action?.label).toBe("Build a basket");
    expect(profileEmpty("Holding", true, "Nia").action?.label).toBe("Explore baskets");
  });

  it("just says what will appear on someone else's, by first name", () => {
    const posts = profileEmpty("Posts", false, "Leo");
    expect(posts.action).toBeUndefined();
    expect(posts.description).toContain("Leo");
    expect(profileEmpty("Holding", false, "Leo").title).toBe("Not holding any baskets");
  });
});
