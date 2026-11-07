import { Panel } from "@/components/data-display/Panel";
import { StockIcon } from "@/components/market/StockIcon";
import { formatUsd } from "@/lib/format";
import type { StockColor } from "@/types/stock";

export type SplitItem = {
  ticker: string;
  name: string;
  weight: number;
  color?: StockColor;
};

type BuySplitProps = {
  amount: number;
  items: SplitItem[];
};

// Live breakdown of how one order is spread across the basket's stocks by weight.
export function BuySplit({ amount, items }: BuySplitProps) {
  const total = items.reduce((sum, it) => sum + it.weight, 0) || 1;
  return (
    <Panel title="Where your money goes">
      <ul className="flex flex-col divide-y divide-line">
        {items.map((it) => (
          <li key={it.ticker} className="flex items-center gap-3 py-2.5">
            <StockIcon ticker={it.ticker} color={it.color} size={32} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{it.name}</span>
              <span className="block text-small text-ink-2">
                <span className="font-semibold tracking-ticker">{it.ticker}</span> · {Math.round((it.weight / total) * 100)}%
              </span>
            </span>
            <span className="font-semibold tabular-nums">{formatUsd((amount * it.weight) / total)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 border-t border-line pt-3 text-small text-ink-3">Fractional shares, bought at market price. Weights reset every quarter.</p>
    </Panel>
  );
}
