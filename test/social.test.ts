import { describe, expect, it } from "vitest";
import { listBasketsBy } from "@/services/catalog";
import {
  friendsHolding,
  getPerson,
  listAllLeaders,
  listBasketIdsHeldBy,
  listLiveTrades,
  listPeopleByHandle,
  listPostsBy,
} from "@/services/social";

describe("people", () => {
  it("finds post authors, leaders and seeded people by handle", async () => {
    expect((await getPerson("leowatches"))?.name).toBe("Leo Park");
    expect((await getPerson("kenjisato"))?.name).toBe("Kenji Sato");
    expect((await getPerson("priyanair"))?.name).toBe("Priya Nair");
    expect(await getPerson("nobody")).toBeUndefined();
  });

  it("lists people in the order asked and drops unknown handles", async () => {
    const people = await listPeopleByHandle(["sofiainvests", "nobody", "amabuilds"]);
    expect(people.map((p) => p.handle)).toEqual(["sofiainvests", "amabuilds"]);
  });

  it("lists only that person's posts", async () => {
    const posts = await listPostsBy("leowatches");
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.every((p) => p.author.handle === "leowatches")).toBe(true);
  });

  it("knows which baskets a person holds and who holds a basket", async () => {
    const held = await listBasketIdsHeldBy("rohanbuys");
    for (const id of held) expect((await friendsHolding(id)).some((p) => p.handle === "rohanbuys")).toBe(true);
    expect(await friendsHolding("no-such-basket")).toEqual([]);
  });

  it("lists the baskets a person curates", async () => {
    const made = await listBasketsBy("basquet");
    expect(made.length).toBeGreaterThan(0);
    expect(made.every((b) => b.curator.handle === "basquet")).toBe(true);
  });

  it("returns the whole ranked table for the live Following filter", async () => {
    const all = await listAllLeaders();
    expect(all.map((l) => l.rank)).toEqual([...all.map((l) => l.rank)].sort((a, b) => a - b));
  });
});

describe("Live trades on Home", () => {
  it("shows other people's basket buys and copies, never your own, sells or single stocks", async () => {
    const trades = await listLiveTrades("niabuilds", 10);
    expect(trades.length).toBeGreaterThan(0);
    for (const t of trades) {
      expect(t.author.handle).not.toBe("niabuilds");
      expect(t.action).not.toBe("Sold");
      expect(t.subject.type).toBe("basket");
    }
  });

  it("puts the newest trade first and respects the limit", async () => {
    const minutes = (time: string) => parseInt(time, 10) * ({ m: 1, h: 60, d: 1440, w: 10080 } as Record<string, number>)[time.slice(-1)]!;
    const trades = await listLiveTrades("niabuilds", 10);
    const ages = trades.map((t) => minutes(t.time));
    expect(ages).toEqual([...ages].sort((a, b) => a - b));
    expect(await listLiveTrades("niabuilds", 2)).toHaveLength(2);
  });
});
