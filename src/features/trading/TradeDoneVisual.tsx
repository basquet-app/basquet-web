import { StockIcon } from "@/components/market/StockIcon";
import { StatusIcon } from "@/components/ui/StatusIcon";

// The stocks you just traded, overlapping, with a check landing on them: the order itself rather than a generic tick.
export function TradeDoneVisual({ tickers }: { tickers: string[] }) {
  return (
    <span aria-hidden className="relative flex items-center trade-rise">
      {tickers.slice(0, 4).map((ticker) => (
        <StockIcon key={ticker} ticker={ticker} size={44} className="ring-bg not-first:-ml-3" />
      ))}
      <span className="absolute -right-4 -bottom-1 rounded-full ring-bg trade-check">
        <StatusIcon kind="ok" icon="check" size="sm" />
      </span>
    </span>
  );
}
