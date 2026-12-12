import { StockIcon } from "@/components/market/StockIcon";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";
import type { PreviewTrade } from "@/lib/rebalance-preview";
import type { WeightPair } from "@/types/rebalance";
import { pct } from "@/lib/drift";

type WeightBarsProps = { rows: WeightPair[]; targetOnly?: boolean; nowLabel?: string; targetLabel?: string; trades?: PreviewTrade[] };

// Each stock's share now against its target: the lime bar is now, the tick is the target. With trades, each row also says what
// a rebalance would sell or buy of it.
export function WeightBars({ rows, targetOnly, nowLabel = "now", targetLabel = "target", trades }: WeightBarsProps) {
  return (
    <ul className="flex w-full flex-col gap-3">
      {rows.map((r) => (
        <li key={r.ticker} className="flex items-center gap-3">
          <StockIcon ticker={r.ticker} size={28} />
          <span className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="flex items-baseline justify-between gap-2 text-small">
              <span className="flex items-baseline gap-2">
                <span className="font-semibold tracking-ticker">{r.ticker}</span>
                <TradeTag trade={trades?.find((t) => t.ticker === r.ticker)} />
              </span>
              <span className="text-ink-2 tabular-nums">
                {pct(r.actualBps)} {nowLabel}{!targetOnly && ` · ${pct(r.targetBps)} ${targetLabel}`}
              </span>
            </span>
            <svg viewBox="0 0 100 6" preserveAspectRatio="none" className="h-1.5 w-full" aria-hidden>
              <rect width="100" height="6" rx="3" className="fill-glass-3" />
              <rect width={Math.min(100, r.actualBps / 100)} height="6" rx="3" className="weight-fill fill-lime" />
              <rect x={Math.min(99.4, r.targetBps / 100)} width="0.6" height="6" className="fill-ink" />
            </svg>
          </span>
        </li>
      ))}
    </ul>
  );
}

function TradeTag({ trade }: { trade?: PreviewTrade }) {
  if (!trade) return null;
  return <span className={cn("text-caption font-semibold tabular-nums", trade.side === "sell" ? "text-down" : "text-up")}>{`${trade.side === "sell" ? "Sell" : "Buy"} ${formatUsd(trade.amount)}`}</span>;
}
