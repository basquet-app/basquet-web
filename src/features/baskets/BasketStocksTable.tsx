import type { Basket } from "@/types/basket";
import type { Stock } from "@/types/stock";
import { SellStockButton } from "@/features/trading/SellStockButton";
import { stockShare } from "@/lib/sell-stock";
import { BasketStockRow } from "./BasketStockRow";

type BasketStocksTableProps = {
  basket: Basket;
  stocks: Stock[];
  /** What you hold of this basket; above zero, each stock can be sold on its own, up to its share. */
  held?: number;
};

export function BasketStocksTable({ basket, stocks, held = 0 }: BasketStocksTableProps) {
  const weight = (ticker: string) => basket.allocation.find((a) => a.label === ticker)?.weight ?? 0;
  return (
    <div className="flex flex-col gap-3">
      <div className="hidden grid-cols-holdings gap-6 pt-2 text-small text-ink-3 lg:grid">
        <span>Stock</span>
        <span>Weight</span>
        <span className="text-right">Price</span>
      </div>
      <ul className="flex flex-col">
        {stocks.map((s) => (
          <BasketStockRow key={s.ticker} stock={s} weight={weight(s.ticker)} action={held > 0 ? <SellStockButton basketId={basket.id} basketName={basket.name} ticker={s.ticker} stockName={s.name} held={stockShare(held, weight(s.ticker))} /> : undefined} />
        ))}
      </ul>
    </div>
  );
}
