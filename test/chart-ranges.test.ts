import { describe, expect, it } from "vitest";
import { dayLabels, periodLabel, rangeStart } from "@/lib/range-dates";
import { toSeries } from "@/lib/series";
import { tradeMarks } from "@/lib/trade-marks";

const UTC = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });

describe("1H and 1D charts", () => {
  it("label points by their time, ending at now", () => {
    expect(dayLabels(["2026-11-18T14:05:00Z", "2026-11-18T14:06:00Z", "2026-11-18T14:07:00Z"], UTC)).toEqual(["2:05 PM", "2:06 PM", "Now"]);
    expect(periodLabel("1H", [])).toBe("Past hour");
    expect(periodLabel("1D", [])).toBe("Past day");
  });

  it("still label day ranges by date, and say Since for a short history", () => {
    const nov18 = Date.UTC(2026, 10, 18);
    expect(dayLabels(["2026-10-23", "2026-11-18"])).toEqual(["Oct 23", "Today"]);
    expect(periodLabel("1Y", ["2026-10-23"], nov18)).toBe("Since Oct 23");
  });

  it("knows when a short range starts, and not a long one", () => {
    expect(rangeStart("1H", Date.UTC(2026, 10, 18, 15))).toBe("2026-11-18T14:00:00.000Z");
    expect(rangeStart("1M")).toBeUndefined();
  });
});

describe("trade marks", () => {
  it("put each trade on its day, one per side per point", () => {
    const days = ["2026-11-16", "2026-11-17", "2026-11-18"];
    const trades = [
      { day: "2026-11-17", side: "buy" as const },
      { day: "2026-11-17", side: "buy" as const },
      { day: "2026-11-18", side: "gift" as const },
      { day: "2026-11-01", side: "sell" as const },
    ];
    expect(tradeMarks(days, trades)).toEqual([
      { index: 1, label: "B", tone: "buy" },
      { index: 2, label: "G", tone: "gift" },
    ]);
  });

  it("place trades by time on 1H and 1D", () => {
    const times = ["2026-11-18T14:00:00Z", "2026-11-18T14:30:00Z", "2026-11-18T15:00:00Z"];
    expect(tradeMarks(times, [{ day: "2026-11-18", at: "2026-11-18T14:20:00Z", side: "sell" }])).toEqual([{ index: 1, label: "S", tone: "sell" }]);
  });
});

describe("chart series", () => {
  it("keeps each point's time on short ranges and its day on long ones", () => {
    const series = toSeries(["1H", "1M"], [
      { period: "1H", points: [{ day: "2026-11-18", at: "2026-11-18T14:00:00Z", value: "1.02" }] },
      { period: "1M", points: [{ day: "2026-11-17", price: "120.5" }] },
    ], (p) => Number(p.value ?? p.price));
    expect(series).toEqual({ values: { "1H": [1.02], "1M": [120.5] }, days: { "1H": ["2026-11-18T14:00:00Z"], "1M": ["2026-11-17"] } });
  });
});
