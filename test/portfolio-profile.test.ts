import { describe, expect, it } from "vitest";
import { BASKETS } from "@/data/baskets";
import { profileEmpty } from "@/features/people/profile-empty";
import { todaysMovers } from "@/services/portfolio";

describe("today's movers", () => {
  it("lists each stock once, biggest swing first, up to the limit", async () => {
    const movers = await todaysMovers(BASKETS.slice(0, 3), 4);
    expect(movers).toHaveLength(4);
    expect(new Set(movers.map((s) => s.ticker)).size).toBe(4);
    const swings = movers.map((s) => Math.abs(s.change));
    expect(swings).toEqual([...swings].sort((a, b) => b - a));
  });

  it("is empty with no baskets", async () => {
    expect(await todaysMovers([])).toEqual([]);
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
