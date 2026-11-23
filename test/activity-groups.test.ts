import { describe, expect, it } from "vitest";
import { toActivity } from "@/api/social-mappers";
import type { ActivityDto } from "@/api/types";
import { clockTime, dateTime, dayLabel, groupByDay, matchesFilter, type ActivityFilter } from "@/lib/activity-groups";
import { parseActivityId } from "@/lib/activity-id";

const NOW = new Date(2026, 10, 21, 9, 30);
const at = (y: number, m: number, d: number, h = 12, min = 0) => new Date(y, m, d, h, min).toISOString();
const row = (kind: ActivityDto["kind"], createdAt: string) => toActivity({ id: `${kind}:${createdAt}`, kind, title: kind, detail: "Completed", amount: "1.00", href: null, createdAt });

describe("activity days", () => {
  it("labels today, yesterday, this year and earlier years", () => {
    expect(dayLabel(at(2026, 10, 21, 0, 1), NOW)).toBe("Today");
    expect(dayLabel(at(2026, 10, 20, 23, 59), NOW)).toBe("Yesterday");
    expect(dayLabel(at(2026, 10, 18), NOW)).toBe("Nov 18");
    expect(dayLabel(at(2025, 11, 31), NOW)).toBe("Dec 31, 2025");
  });

  it("crosses a month boundary for yesterday", () => {
    expect(dayLabel(at(2026, 10, 30, 22), new Date(2026, 11, 1, 8))).toBe("Yesterday");
  });

  it("writes clock times and detail dates", () => {
    expect(clockTime(at(2026, 10, 21, 0, 5))).toBe("12:05 AM");
    expect(clockTime(at(2026, 10, 21, 14, 14))).toBe("2:14 PM");
    expect(dateTime(at(2026, 10, 21, 14, 14), NOW)).toBe("Nov 21, 2:14 PM");
    expect(dateTime(at(2025, 0, 3, 9, 0), NOW)).toBe("Jan 3, 2025, 9:00 AM");
  });

  it("can work in UTC, so the server's render matches the browser's first one", () => {
    expect(clockTime("2026-11-21T14:14:00Z", true)).toBe("2:14 PM");
    expect(dayLabel("2026-11-20T23:59:00Z", new Date("2026-11-21T00:30:00Z"), true)).toBe("Yesterday");
  });

  it("groups newest-first rows by day, keeping their order", () => {
    const items = [row("buy", at(2026, 10, 21, 9)), row("deposit", at(2026, 10, 21, 8)), row("sell", at(2026, 10, 20)), row("withdrawal", at(2026, 10, 18))];
    expect(groupByDay(items, NOW).map((g) => [g.label, g.items.map((i) => i.kind)])).toEqual([
      ["Today", ["buy", "deposit"]],
      ["Yesterday", ["sell"]],
      ["Nov 18", ["withdrawal"]],
    ]);
  });
});

describe("activity filters", () => {
  it("matches each chip to its kinds, with rebalances and creator fees only under All", () => {
    const others: ActivityFilter[] = ["Buys", "Sells", "Gifts", "Deposits", "Withdrawals"];
    for (const kind of ["rebalance", "creator_fee"] as const) {
      expect(matchesFilter(row(kind, at(2026, 10, 21)), "All")).toBe(true);
      expect(others.some((f) => matchesFilter(row(kind, at(2026, 10, 21)), f))).toBe(false);
    }
    expect(matchesFilter(row("gift_claimed", at(2026, 10, 21)), "Gifts")).toBe(true);
    expect(matchesFilter(row("sell", at(2026, 10, 21)), "Sells")).toBe(true);
    expect(matchesFilter(row("buy", at(2026, 10, 21)), "Sells")).toBe(false);
  });
});

describe("activity rows", () => {
  const base = { title: "x", amount: "2.50", href: null, createdAt: at(2026, 10, 21) };

  it("marks money in, pending and failed rows, and names a deposit's source", () => {
    expect(toActivity({ ...base, id: "deposit:1", kind: "deposit", detail: "USDC", source: "card" })).toMatchObject({ detail: "Card", incoming: true, amount: 2.5 });
    expect(toActivity({ ...base, id: "order:1", kind: "buy", detail: "Processing" })).toMatchObject({ pending: true, incoming: false, detail: "Processing" });
    expect(toActivity({ ...base, id: "withdrawal:1", kind: "withdrawal", detail: "Sending" })).toMatchObject({ pending: true });
    expect(toActivity({ ...base, id: "order:2", kind: "sell", detail: "Failed: price moved" })).toMatchObject({ failed: true, incoming: true });
    expect(toActivity({ ...base, id: "order:3", kind: "buy", detail: "Completed" }).detail).toBe("");
  });

  it("gives a creator fee the sparkle and a +, and maps app links to web pages", () => {
    const fee = toActivity({ ...base, id: "fee:abc", kind: "creator_fee", title: "Earned from Leo Chips", detail: "Creator fee", href: "/basket/leo-chips", txHash: "0xabc" });
    expect(fee).toMatchObject({ icon: "sparkle", incoming: true, href: "/baskets/leo-chips", txUrl: "https://basescan.org/tx/0xabc" });
  });

  it("reads activity ids, escaped or not", () => {
    expect(parseActivityId("deposit%3A42")).toEqual({ id: "deposit:42", type: "deposit", ref: "42" });
    expect(parseActivityId("gift:abc:sent")).toEqual({ id: "gift:abc:sent", type: "gift", ref: "abc:sent" });
  });
});
