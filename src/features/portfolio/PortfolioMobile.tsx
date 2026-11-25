import { EmptyPortfolio } from "./EmptyPortfolio";
import Link from "next/link";
import { ListRow } from "@/components/data-display/ListRow";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { BalanceChange } from "@/components/wallet/BalanceChange";
import { PrivateMoney } from "@/components/wallet/PrivateMoney";
import { countStocks } from "@/lib/holdings";
import type { Basket } from "@/types/basket";
import type { Portfolio, PortfolioPosition } from "@/types/portfolio";
import type { AllocationItem, Stock } from "@/types/stock";
import { ExposurePanel } from "./ExposurePanel";
import { RecurringBuys } from "./RecurringBuys";
import { TodayMovers } from "./TodayMovers";

type PortfolioMobileProps = {
  portfolio: Portfolio;
  positions: (PortfolioPosition & { basket: Basket })[];
  exposure: AllocationItem[];
  movers: Stock[];
  /** Every basket a holding or recurring buy is for, so each shows its name. */
  named: Basket[];
  /** Popular baskets to start with, while nothing is held. */
  suggestions: Basket[];
};

export function PortfolioMobile({ portfolio, positions, exposure, movers, named, suggestions }: PortfolioMobileProps) {
  return (
    <div className="flex flex-col gap-6 lg:hidden">
      <div className="flex flex-col gap-2">
        <span className="text-small text-ink-2">Total value</span>
        <p className="text-display-xl">
          <PrivateMoney value={portfolio.value} />
        </p>
        <BalanceChange value={portfolio.changePct} amount={portfolio.change} period="all time" />
      </div>
      <TodayMovers stocks={movers} />
      {positions.length ? null : <EmptyPortfolio suggestions={suggestions} />}
      <section className={positions.length ? "flex flex-col gap-3" : "hidden"}>
        <SectionHead title="Baskets" />
        <div className="-mx-2 flex flex-col">
          {positions.map((p) => (
            <Link key={p.basketId} href={`/baskets/${p.basketId}`} className="rounded-md transition-colors hover:bg-glass focus-ring">
              <ListRow
                className="px-2"
                leading={<Spheres items={p.basket.allocation.slice(0, 3)} size={32} />}
                title={p.basket.name}
                subtitle={`${p.basket.allocation.length} stocks · ${p.weight}%`}
                end={
                  <div className="text-right">
                    <div className="font-semibold tabular-nums">
                      <PrivateMoney value={p.value} />
                    </div>
                    <Delta value={p.returnPct} size="sm" />
                  </div>
                }
              />
            </Link>
          ))}
        </div>
      </section>
      <RecurringBuys items={portfolio.recurring} baskets={named} />
      {positions.length ? <ExposurePanel items={exposure} stockCount={countStocks(positions.map((p) => p.basket))} /> : null}
    </div>
  );
}
