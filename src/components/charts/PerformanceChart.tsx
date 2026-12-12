"use client";

import { useState, type ReactNode } from "react";
import { Delta } from "@/components/ui/Delta";
import { Money } from "@/components/ui/Money";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { HIDDEN_AMOUNT } from "@/constants/copy";
import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
import { changePct, formatUsd } from "@/lib/format";
import { dayLabels, periodLabel, rangeStart, seriesSpan } from "@/lib/range-dates";
import { tradeMarks } from "@/lib/trade-marks";
import type { Series } from "@/types/chart";
import type { Trade } from "@/types/portfolio";
import { useQuotes } from "@/components/session/LivePricesProvider";
import { LineChart, type ChartHeight } from "./LineChart";

type PerformanceChartProps = {
  series: Series;
  defaultRange: string;
  header?: ReactNode;
  tipValue?: boolean;
  height?: ChartHeight;
  label: string;
  /** Show the latest value above the change, e.g. a basket's price. */
  priced?: boolean;
  /** An action at the right end of the range row (e.g. Deposit on phone Home); the row then takes the full width. */
  rangeAction?: ReactNode;
  /** Live balance for the final sample and the fallback line on new accounts. */
  current?: number;
  /** Your trades, shown as B, S and G badges on the line. */
  trades?: Trade[];
  /** The live price shown above the chart (kept live for this ticker), so the end tag never disagrees with it; history lags the quote. */
  last?: { price: number; ticker: string };
};

export function PerformanceChart({ series, defaultRange, header, tipValue, height, label, priced, rangeAction, current, trades, last }: PerformanceChartProps) {
  const [range, setRange] = useState(defaultRange);
  const { hidden } = useBalanceVisibility();
  const history = series.values[range] ?? [];
  // One point (or none) is not a chart: a new account shows a level line at today's value instead of a lone dot.
  const young = history.length < 2 && current != null;
  // The cached series can trail the balance shown in the header.
  const values = current == null ? history : young ? [current, current] : [...history.slice(0, -1), current];
  const days = young ? [] : (series.days[range] ?? []);
  const period = periodLabel(range, days);
  const quotes = useQuotes();
  const end = last ? (quotes[last.ticker]?.price ?? last.price) : (values[values.length - 1] ?? 0);
  const rangePicker = <SegmentedControl className="chart-range" label="Time range" options={Object.keys(series.values)} value={range} onChange={setRange} />;
  return (
    <div className={header ? "balance-figure flex flex-col gap-4" : "flex flex-col gap-4"}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        {header ?? (
          <div className="flex flex-col gap-1">
            {priced ? <Money value={values[values.length - 1] ?? 0} className="text-display" /> : null}
            <Delta value={changePct(values)} size={priced ? "md" : "lg"} period={period} />
          </div>
        )}
        {!header && !rangeAction && rangePicker}
      </div>
      <LineChart values={values} height={height} labels={young ? undefined : dayLabels(days)} marks={young ? [] : tradeMarks(days, trades, rangeStart(range))} formatValue={(v) => (hidden ? "$" + HIDDEN_AMOUNT : formatUsd(v))} tip={tipValue ? (hidden ? "$" + HIDDEN_AMOUNT : formatUsd(end)) : "Today"} label={`${label}, ${period}`} down={changePct(values) < 0} span={seriesSpan(range, days)} />
      {(header || rangeAction) && <div className="chart-ranges">{rangePicker}{rangeAction}</div>}
    </div>
  );
}
