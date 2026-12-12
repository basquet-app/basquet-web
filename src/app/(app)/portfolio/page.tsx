import type { Metadata } from "next";
import { RefreshEvery } from "@/components/session/RefreshEvery";
import { NO_HOVER_FILL } from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { ActivityPanel } from "@/features/portfolio/ActivityPanel";
import { EmptyPortfolio } from "@/features/portfolio/EmptyPortfolio";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { PortfolioBasketsTable } from "@/features/portfolio/PortfolioBasketsTable";
import { PortfolioMobile } from "@/features/portfolio/PortfolioMobile";
import { PortfolioChart } from "@/features/portfolio/PortfolioChart";
import { RebalanceButton } from "@/features/portfolio/RebalanceButton";
import { RecurringBuys } from "@/features/portfolio/RecurringBuys";
import { TodayMovers } from "@/features/portfolio/TodayMovers";
import { countStocks } from "@/lib/holdings";
import { getBasketsByIds, listTrendingBaskets } from "@/services/catalog";
import { getExposure, getPortfolio, getPortfolioSeries, todaysMovers } from "@/services/portfolio";
import { viewer } from "@/services/session";

export const metadata: Metadata = { title: "Portfolio" };

export default async function PortfolioPage() {
  await viewer();
  const [portfolio, exposure, series] = await Promise.all([getPortfolio(), getExposure(), getPortfolioSeries()]);
  const heldIds = portfolio.positions.map((p) => p.basketId);
  const baskets = await getBasketsByIds(heldIds);
  const basketNames = Object.fromEntries(baskets.map((b) => [b.id, b.name]));
  // Recurring buys can be for baskets you don't hold right now, so their names come from the catalog too.
  const named = await getBasketsByIds([...new Set([...heldIds, ...portfolio.recurring.map((r) => r.basketId)])]);
  const empty = portfolio.positions.length === 0;
  const suggestions = empty ? await listTrendingBaskets(3) : [];
  const movers = await todaysMovers(baskets);
  const positions = portfolio.positions.flatMap((p) => {
    const basket = baskets.find((b) => b.id === p.basketId);
    return basket ? [{ ...p, basket }] : [];
  });
  return (
    <>
      <RefreshEvery />
      <TopBar title="Portfolio" action={<ButtonLink href="/baskets" icon="plus">Buy</ButtonLink>} />
      <AppBar
        left={<BackButton href="/menu" label="Back to menu" />}
        title="Portfolio"
        right={empty ? undefined : <RebalanceButton basketIds={heldIds} basketNames={basketNames} variant="ghost" icon="sliders" className={cn("-mr-3.5", NO_HOVER_FILL)} aria-label="Rebalance" />}
      />
      <PortfolioMobile portfolio={portfolio} series={series} positions={positions} exposure={exposure} movers={movers} named={named} suggestions={suggestions} />
      <TwoColumn
        className="hidden lg:grid"
        airy
        main={
          <div className="flex flex-col gap-10">
            <section className="flex flex-col gap-5">
              <PortfolioChart portfolio={portfolio} series={series} action={empty ? undefined : <RebalanceButton basketIds={heldIds} basketNames={basketNames} variant="tertiary" size="sm" icon="swap">Rebalance</RebalanceButton>} />
              {empty ? null : <TodayMovers stocks={movers} />}
            </section>
            {/* With nothing held yet, a proper start instead of an empty table: popular baskets and a way in. */}
            {empty ? <EmptyPortfolio suggestions={suggestions} /> : <PortfolioBasketsTable positions={positions} />}
            <RecurringBuys items={portfolio.recurring} baskets={named} />
          </div>
        }
        rail={
          <>
            {empty ? null : <ExposurePanel items={exposure} stockCount={countStocks(baskets)} />}
            <ActivityPanel items={portfolio.activity} limit={5} />
          </>
        }
      />
    </>
  );
}
