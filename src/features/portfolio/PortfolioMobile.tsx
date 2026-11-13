import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyNote } from "@/components/data-display/EmptyNote";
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
};

export function PortfolioMobile({ portfolio, positions, exposure, movers }: PortfolioMobileProps) {
  return (
    <div className="flex flex-col gap-6 lg:hidden">
      <div className="flex flex-col gap-2">
        <span className="text-small text-ink-2">Total value</span>
        <p className="text-display-xl">
          <PrivateMoney value={portfolio.value} />
        </p>
        <BalanceChange value={portfolio.changePct} amount={portfolio.change} />
      </div>
      <TodayMovers stocks={movers} />
      <section className="flex flex-col gap-3">
        <SectionHead title="Baskets" />
        {positions.length ? null : <EmptyNote icon="basket" title="No baskets yet" description="Buy a basket from $5 and it shows up here with its value and return." action={<ButtonLink href="/baskets" variant="tertiary" size="sm">Explore baskets</ButtonLink>} />}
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
      <RecurringBuys items={portfolio.recurring} baskets={positions.map((p) => p.basket)} />
      <ExposurePanel items={exposure} stockCount={countStocks(positions.map((p) => p.basket))} />
    </div>
  );
}
