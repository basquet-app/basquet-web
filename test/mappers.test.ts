import { describe, expect, it } from "vitest";
import { toBasket, toMoney, toRecurring, toWebHref } from "@/api/mappers";
import { toActivity, toNotification, toPost } from "@/api/social-mappers";
import { timeAgo } from "@/lib/time-ago";

const NOW = new Date("2026-11-11T12:00:00Z").getTime();
const ago = (minutes: number) => new Date(NOW - minutes * 60_000).toISOString();

describe("mappers", () => {
  it("turns money strings into numbers, treating missing as zero", () => {
    expect(toMoney("25.50")).toBe(25.5);
    expect(toMoney(null)).toBe(0);
  });

  it("maps a basket card, colouring stocks by place and naming a removed curator", () => {
    const basket = toBasket({ id: "b", name: "B", description: "", curator: null, allocation: [{ label: "NVDA", weight: 60 }, { label: "MU", weight: 40 }], returnPct: 1, period: "1Y", spark: [1], holders: 0, minAmount: "5.00" });
    expect(basket.minAmount).toBe(5);
    expect(basket.curator.name).toBe("Someone");
    expect(basket.allocation.map((a) => a.color)).toEqual([1, 2]);
  });

  it("rewrites app links to web routes", () => {
    expect(toWebHref("/basket/chip-kings")).toBe("/baskets/chip-kings");
    expect(toWebHref("/user/leo")).toBe("/people/leo");
    expect(toWebHref("/portfolio")).toBe("/portfolio");
  });

  it("shows short relative times", () => {
    expect(timeAgo(ago(0), NOW)).toBe("now");
    expect(timeAgo(ago(5), NOW)).toBe("5m");
    expect(timeAgo(ago(180), NOW)).toBe("3h");
    expect(timeAgo(ago(60 * 48), NOW)).toBe("2d");
  });

  it("maps posts and notifications with web links and a fallback icon", () => {
    const post = toPost({ id: "p", author: null, createdAt: ago(1), action: "Bought", subject: { type: "basket", id: "b", name: "B" }, preview: { href: "/basket/b", caption: "", returnPct: 0, period: "1Y", items: [{ label: "NVDA", weight: 100 }] }, body: "", reactions: [] });
    expect(post.preview?.href).toBe("/baskets/b");
    expect(post.author.name).toBe("Someone");
    const note = toNotification({ id: "n", icon: "rocket", title: "", body: "", href: "/basket/b", createdAt: ago(1), unread: true });
    expect(note.icon).toBe("bell");
    expect(note.href).toBe("/baskets/b");
  });

  it("maps recurring buys and activity rows", () => {
    const plan = toRecurring({ id: "r", basketId: "b", amount: "10.00", cadence: "weekly", status: "paused", nextRunAt: "2026-11-16T09:00:00Z", buys: 3 });
    expect(plan).toMatchObject({ amount: 10, cadence: "every week", paused: true, buys: 3 });
    const row = toActivity({ id: "a", kind: "deposit", title: "Added funds", detail: "", amount: "100.00", href: null, createdAt: new Date().toISOString() });
    expect(row).toMatchObject({ kind: "deposit", icon: "arrow-down-left", detail: "", amount: 100, incoming: true, pending: false, failed: false });
  });
});
