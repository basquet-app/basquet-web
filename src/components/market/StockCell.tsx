import { StockIcon } from "@/components/market/StockIcon";
import type { StockIconSize } from "@/components/market/stock-icon-sizes";
import type { StockColor } from "@/types/stock";

type StockCellProps = {
  ticker: string;
  name: string;
  color?: StockColor;
  size?: StockIconSize;
};

export function StockCell({ ticker, name, color, size = 36 }: StockCellProps) {
  return (
    <span className="flex min-w-0 items-center gap-3 font-semibold">
      <StockIcon ticker={ticker} color={color} size={size} />
      <span className="min-w-0">
        <span className="block truncate">{name}</span>
        <span className="block text-small font-semibold tracking-ticker text-ink-2">{ticker}</span>
      </span>
    </span>
  );
}
