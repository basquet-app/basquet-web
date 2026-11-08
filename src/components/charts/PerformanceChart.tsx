"use client";

import { useState, type ReactNode } from "react";
import { Delta } from "@/components/ui/Delta";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { HIDDEN_AMOUNT } from "@/constants/copy";
import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
import { changePct, formatUsd } from "@/lib/format";
import { rangeLabels } from "@/lib/range-dates";
import { LineChart, type ChartHeight } from "./LineChart";

type PerformanceChartProps = {
  series: Record<string, number[]>;
  defaultRange: string;
  header?: ReactNode;
  tipValue?: boolean;
  height?: ChartHeight;
  label: string;
  /** Tint the fill green or red by the selected range's direction. */
  toned?: boolean;
};

export function PerformanceChart({ series, defaultRange, header, tipValue, height, label, toned }: PerformanceChartProps) {
  const [range, setRange] = useState(defaultRange);
  const { hidden } = useBalanceVisibility();
  const values = series[range] ?? [];
  const period = range === "ALL" ? "All time" : `Past ${range}`;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        {header ?? <Delta value={changePct(values)} size="lg" period={period} />}
        <SegmentedControl label="Time range" options={Object.keys(series)} value={range} onChange={setRange} />
      </div>
      <LineChart values={values} height={height} labels={rangeLabels(range, values.length)} formatValue={(v) => (hidden ? "$" + HIDDEN_AMOUNT : formatUsd(v))} tip={tipValue ? (hidden ? "$" + HIDDEN_AMOUNT : formatUsd(values[values.length - 1] ?? 0)) : "Today"} label={`${label}, ${period}`} tone={toned ? (changePct(values) >= 0 ? "up" : "down") : undefined} />
    </div>
  );
}
