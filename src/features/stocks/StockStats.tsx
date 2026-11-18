import { Delta } from "@/components/ui/Delta";
import { formatUsd } from "@/lib/format";
import { periodLabel } from "@/lib/range-dates";
import type { Series } from "@/types/chart";

type StockStatsProps = { series: Series; baskets: number };

// A few numbers under the chart, from the stock's own price history: how it moved over the month, its range over the longest
// history we have, and how many baskets hold it.
export function StockStats({ series, baskets }: StockStatsProps) {
  const month = series.values["1M"] ?? [];
  const long = series.values["1Y"] ?? [];
  // "Since Nov 12" reads "since Nov 12" after Low or High; only the first word drops its capital.
  const span = periodLabel("1Y", series.days["1Y"] ?? []);
  const after = span.charAt(0).toLowerCase() + span.slice(1);
  const first = month[0];
  const last = month.at(-1);
  const stats = [
    { label: periodLabel("1M", series.days["1M"] ?? []), value: first && last ? <Delta value={((last - first) / first) * 100} size="md" /> : "–" },
    { label: `Low ${after}`, value: long.length ? formatUsd(Math.min(...long)) : "–" },
    { label: `High ${after}`, value: long.length ? formatUsd(Math.max(...long)) : "–" },
    { label: "In baskets", value: String(baskets) },
  ];
  return (
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col gap-1 rounded-md bg-glass px-4 py-3">
          <dt className="text-small text-ink-2">{s.label}</dt>
          <dd className="text-lead font-semibold tabular-nums">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
