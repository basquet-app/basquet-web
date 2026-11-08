import type { Basket } from "@/types/basket";
import type { Stock } from "@/types/stock";
import { BasketStockRow } from "./BasketStockRow";

type BasketStocksTableProps = {
  basket: Basket;
  stocks: Stock[];
};

export function BasketStocksTable({ basket, stocks }: BasketStocksTableProps) {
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
          <BasketStockRow key={s.ticker} stock={s} weight={weight(s.ticker)} />
        ))}
      </ul>
    </div>
  );
}
