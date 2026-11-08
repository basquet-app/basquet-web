import { Delta } from "@/components/ui/Delta";
import { RANGE_YEARS, backtest, cadenceOf } from "@/lib/backtest";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";

type PastBuysLineProps = {
  series: Record<string, number[]>;
  range: string;
  amount: number;
  frequency: string;
  align?: "start" | "center";
  className?: string;
};

const SPAN: Record<string, string> = { "1M": "the past month", "6M": "the past 6 months", "1Y": "the past year" };

// "$1,300 put in over the past year would be worth $1,612 (+24%)": the same buys replayed on the basket's real past prices.
export function PastBuysLine({ series, range, amount, frequency, align = "start", className }: PastBuysLineProps) {
  const result = backtest(series[range] ?? [], RANGE_YEARS[range] ?? 1, amount, cadenceOf(frequency));
  if (!result) return null;
  return (
    <div className={cn("flex flex-col gap-1", align === "center" ? "items-center text-center" : "items-start", className)}>
      <p className="text-small text-ink-2">
        {formatUsd(result.invested)} put in over {SPAN[range] ?? "this period"} would be worth
      </p>
      <p className="flex items-baseline gap-2">
        <span className="text-title tabular-nums">{formatUsd(result.value)}</span>
        <Delta value={result.pct} size="sm" />
      </p>
      <p className="text-caption text-ink-3">Based on past prices. Past returns don’t predict future ones.</p>
    </div>
  );
}
