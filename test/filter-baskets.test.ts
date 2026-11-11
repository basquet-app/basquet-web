import { describe, expect, it } from "vitest";
import { BASKETS } from "./fixtures";
import { filterBaskets } from "@/features/baskets/filter-baskets";

const names = (list: { name: string }[]) => list.map((b) => b.name);
const curated = (b: (typeof BASKETS)[number]) => Boolean(b.tags?.some((t) => t.label === "Curated"));

describe("Baskets explorer tabs", () => {
  it("All shows every basket, best return first", () => {
    const all = filterBaskets(BASKETS, "All", "best", "niabuilds", []);
    expect(all).toHaveLength(BASKETS.length);
    const returns = all.map((b) => b.returnPct);
    expect(returns).toEqual([...returns].sort((a, b) => b - a));
  });

  it("Saved shows only bookmarked baskets", () => {
    const saved = filterBaskets(BASKETS, "Saved", "best", "niabuilds", ["streaming-wars"]);
    expect(saved.map((b) => b.id)).toEqual(["streaming-wars"]);
    expect(filterBaskets(BASKETS, "Saved", "best", "niabuilds", [])).toEqual([]);
  });

  it("Curated and Community split the list between them", () => {
    const c = filterBaskets(BASKETS, "Curated", "best", "niabuilds", []);
    const m = filterBaskets(BASKETS, "Community", "best", "niabuilds", []);
    expect(c.every(curated)).toBe(true);
    expect(m.some(curated)).toBe(false);
    expect(c.length + m.length).toBe(BASKETS.length);
  });

  it("Yours shows baskets you curate", () => {
    const yours = filterBaskets(BASKETS, "Yours", "best", "niabuilds", []);
    expect(yours.length).toBeGreaterThan(0);
    expect(yours.every((b) => b.curator.handle === "niabuilds")).toBe(true);
  });

  it("Yours is empty for a signed-out visitor", () => {
    expect(filterBaskets(BASKETS, "Yours", "best", "", [])).toEqual([]);
  });

  it("Trending ranks by holders whatever the sort menu says", () => {
    const holders = filterBaskets(BASKETS, "Trending", "name", "niabuilds", []).map((b) => b.holders);
    expect(holders).toEqual([...holders].sort((a, b) => b - a));
  });

  it("sorts A to Z by name", () => {
    const sorted = names(filterBaskets(BASKETS, "All", "name", "niabuilds", []));
    expect(sorted).toEqual([...sorted].sort((a, b) => a.localeCompare(b)));
  });
});
