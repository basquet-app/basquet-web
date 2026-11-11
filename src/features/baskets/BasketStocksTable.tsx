import type { Basket } from "@/types/basket";
import type { Stock } from "@/types/stock";
import { SellStockButton } from "@/features/trading/SellStockButton";
import { BasketStockRow } from "./BasketStockRow";

type BasketStocksTableProps = {
  basket: Basket;
  stocks: Stock[];
  /** You hold this basket, so each stock can be sold on its own. */
  owned?: boolean;
};

export function BasketStocksTable({ basket, stocks, owned }: BasketStocksTableProps) {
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
          <BasketStockRow key={s.ticker} stock={s} weight={weight(s.ticker)} action={owned ? <SellStockButton basketId={basket.id} basketName={basket.name} ticker={s.ticker} stockName={s.name} /> : undefined} />
        ))}
      </ul>
    </div>
  );
}
