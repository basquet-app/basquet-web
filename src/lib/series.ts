import type { HistoryDto } from "@/api/types";
import type { Series } from "@/types/chart";

// The ranges every basket and stock chart offers, like the app; the portfolio adds ALL.
export const ASSET_PERIODS = ["1H", "1D", "1M", "1Y"] as const;

type Point = HistoryDto["points"][number];

// One chart series from a history response per range: each point's value (via `value`) and its day, or its time on 1H and 1D.
export function toSeries(periods: readonly string[], histories: HistoryDto[], value: (p: Point) => number): Series {
  return {
    values: Object.fromEntries(periods.map((period, i) => [period, (histories[i]?.points ?? []).map(value)])),
    days: Object.fromEntries(periods.map((period, i) => [period, (histories[i]?.points ?? []).map((p) => p.at ?? p.day)])),
  };
}

// Before the first nightly close the daily series has just the live point.
// Reuse the signup-bounded intraday history instead of drawing a flat year.
export function portfolioSeries(periods: readonly string[], histories: HistoryDto[]): Series {
  const series = toSeries(periods, histories, (p) => Number(p.value));
  const times = series.days["1D"];
  if (!times || times.length < 2) return series;
  for (const range of ["1M", "1Y", "ALL"]) {
    const days = series.days[range];
    if (days?.length === 1 && times[0].slice(0, 10) === days[0]) {
      series.days[range] = times;
      series.values[range] = series.values["1D"];
    }
  }
  return series;
}
