import Link from "next/link";
import { WeightRing } from "@/components/charts/WeightRing";
import { StockIcon } from "@/components/market/StockIcon";
import { LiveChange, LivePrice } from "@/components/market/LiveQuote";
import type { ReactNode } from "react";
import type { Stock } from "@/types/stock";

type BasketStockRowProps = {
  stock: Stock;
  weight: number;
  /** Sell for this one stock, on baskets you own. */
  action?: ReactNode;
};

export function BasketStockRow({ stock, weight, action }: BasketStockRowProps) {
  return (
    <li className="divider-inset-13 grid grid-cols-fill-auto items-center gap-4 py-3.5 lg:grid-cols-holdings lg:gap-6">
      <span className="flex min-w-0 items-center gap-3">
        <StockIcon ticker={stock.ticker} color={stock.color} size={40} />
        <span className="min-w-0">
          <Link href={`/stocks/${encodeURIComponent(stock.ticker)}`} className="block truncate font-semibold hover:underline focus-ring">
            {stock.name}
          </Link>
          <span className="block text-small text-ink-2">
            <span className="font-semibold tracking-ticker">{stock.ticker}</span>
            <span className="lg:hidden"> · {weight}%</span>
          </span>
        </span>
      </span>
      <span className="hidden items-center gap-2.5 lg:flex">
        <WeightRing value={weight} />
        <span className="font-semibold tabular-nums">{weight}%</span>
      </span>
      <span className="flex items-center gap-3">
        <span className="flex flex-col items-end">
          <LivePrice ticker={stock.ticker} price={stock.price} change={stock.change} className="font-semibold tabular-nums" />
          <LiveChange ticker={stock.ticker} price={stock.price} change={stock.change} size="sm" />
        </span>
        {action}
      </span>
    </li>
  );
}
