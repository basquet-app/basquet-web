import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { BuildBasketButton } from "@/features/builder/BuildBasketButton";
import { BuyButton } from "@/features/trading/BuyButton";
import type { Basket } from "@/types/basket";
import type { Stock } from "@/types/stock";

type StockBasketsProps = { stock: Stock; holding: { basket: Basket; weight: number }[]; pool: Stock[] };

// The way to own a stock: each basket holding it (how much of the basket it is, the basket's return, Buy), then build your own
// with it already picked.
export function StockBaskets({ stock, holding, pool }: StockBasketsProps) {
  return (
    <section className="glass glass-rim flex flex-col gap-4 rounded-lg p-5 sm:p-6">
      <div>
        <h2 className="text-section">Buy {stock.ticker}</h2>
        <p className="mt-1 text-small text-ink-2">
          {holding.length ? `Stocks are bought through baskets. ${holding.length === 1 ? "This one holds" : "These hold"} ${stock.ticker}.` : `No basket holds ${stock.ticker} yet. Build one with it.`}
        </p>
      </div>
      {holding.length ? (
        <ul className="-mx-2 flex flex-col">
          {holding.map(({ basket, weight }) => (
            <li key={basket.id} className="flex items-center gap-3 rounded-md px-2 py-2.5 hover:bg-glass">
              <Spheres items={basket.allocation.slice(0, 3)} size={24} />
              <Link href={`/baskets/${basket.id}`} className="min-w-0 flex-1 rounded-sm focus-ring">
                <span className="block truncate font-semibold">{basket.name}</span>
                <span className="block text-small text-ink-2">
                  {weight}% {stock.ticker} · <Delta value={basket.returnPct} size="sm" />
                </span>
              </Link>
              <BuyButton basketId={basket.id} size="sm">
                Buy
              </BuyButton>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="border-t border-line pt-4">
        <BuildBasketButton pool={pool} start={stock} />
      </div>
    </section>
  );
}
