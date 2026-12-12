import { describe, expect, it } from "vitest";
import { portfolioSeries } from "@/lib/series";
import { dayLabels, periodLabel } from "@/lib/range-dates";

const NOW = Date.parse("2026-11-12T12:00:00Z");

describe("chart dates", () => {
  it("labels each point with its real date, the newest as Today", () => {
    expect(dayLabels(["2026-08-24", "2026-10-01", "2026-11-12"])).toEqual(["Aug 24", "Oct 1", "Today"]);
  });

  it("says Since when the history is shorter than the range, and Past when it covers it", () => {
    expect(periodLabel("1Y", ["2026-08-24", "2026-11-12"], NOW)).toBe("Since Aug 24");
    expect(periodLabel("1M", ["2026-10-13", "2026-11-12"], NOW)).toBe("Past 1M");
    expect(periodLabel("ALL", ["2026-08-24"], NOW)).toBe("All time");
  });
});

describe("first-day portfolio", () => {
  const daily = { day: "2026-11-12", value: "5.00" };
  const times = ["2026-11-12T09:11:00Z", "2026-11-12T12:00:00Z"];
  const intraday = { period: "1D", points: times.map((at, i) => ({ ...daily, at, value: i ? daily.value : "0.00" })) };

  it("uses actual times from signup until now when there is no prior day", () => {
    const series = portfolioSeries(["1D", "1Y", "ALL"], [intraday, { period: "1Y", points: [daily] }, { period: "ALL", points: [daily] }]);
    for (const key of ["1Y", "ALL"]) {
      expect(series.days[key]).toEqual(times);
      expect(series.values[key]).toEqual([0, 5]);
      expect(dayLabels(series.days[key]).at(-1)).toBe("Now");
    }
    expect(periodLabel("1Y", series.days["1Y"], NOW)).toBe("Since Nov 12");
  });

  it("leaves daily data alone when a previous close exists", () => {
    const points = [{ ...daily, day: "2026-11-11" }, daily];
    const series = portfolioSeries(["1D", "ALL"], [intraday, { period: "ALL", points }]);
    expect(series.days.ALL).toEqual(["2026-11-11", "2026-11-12"]);
  });
});
