import { describe, expect, it } from "vitest";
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
