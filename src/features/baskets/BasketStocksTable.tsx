import { Panel } from "@/components/data-display/Panel";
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
    <Panel title="What’s inside" action={<span className="text-small text-ink-2">{basket.allocation.length} stocks<span className="max-sm:hidden"> · rebalanced quarterly</span></span>}>
      <div className="hidden grid-cols-holdings gap-6 pb-2 text-small text-ink-3 lg:grid">
        <span>Stock</span>
        <span>Weight</span>
        <span className="text-right">Price</span>
      </div>
      <ul className="-mb-3.5 divide-y divide-line">
        {stocks.map((s) => (
          <BasketStockRow key={s.ticker} stock={s} weight={weight(s.ticker)} />
        ))}
      </ul>
    </Panel>
  );
}
