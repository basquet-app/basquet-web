import type { Metadata } from "next";
import { NO_HOVER_FILL } from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { ToastButton } from "@/components/toasts/ToastButton";
import { ActivityPanel } from "@/features/portfolio/ActivityPanel";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { PortfolioBasketsTable } from "@/features/portfolio/PortfolioBasketsTable";
import { PortfolioMobile } from "@/features/portfolio/PortfolioMobile";
import { PortfolioSummary } from "@/features/portfolio/PortfolioSummary";
import { RecurringBuys } from "@/features/portfolio/RecurringBuys";
import { TodayMovers } from "@/features/portfolio/TodayMovers";
import { SellButton } from "@/features/trading/SellButton";
import { gainFromReturn } from "@/lib/returns";
import { countStocks } from "@/lib/holdings";
import { getBasketsByIds } from "@/services/catalog";
import { getExposure, getPortfolio, todaysMovers } from "@/services/portfolio";

export const metadata: Metadata = { title: "Portfolio" };

export default async function PortfolioPage() {
  const [portfolio, exposure] = await Promise.all([getPortfolio(), getExposure()]);
  const baskets = await getBasketsByIds(portfolio.positions.map((p) => p.basketId));
  const movers = await todaysMovers(baskets);
  const positions = portfolio.positions.flatMap((p) => {
    const basket = baskets.find((b) => b.id === p.basketId);
    return basket ? [{ ...p, basket }] : [];
  });
  const top = positions[0];
  return (
    <>
      <TopBar title="Portfolio" action={<ButtonLink href="/baskets" icon="plus">Buy</ButtonLink>} />
      <AppBar
        left={<BackButton href="/menu" label="Back to menu" />}
        title="Portfolio"
        right={<ToastButton variant="ghost" icon="sliders" className={cn("-mr-3.5", NO_HOVER_FILL)} aria-label="Rebalance" toast={{ kind: "ok", title: "Rebalance queued" }} />}
      />
      <PortfolioMobile portfolio={portfolio} positions={positions} exposure={exposure} movers={movers} />
      <TwoColumn
        className="hidden lg:grid"
        airy
        main={
          <div className="flex flex-col gap-10">
            <PortfolioSummary
              value={portfolio.value}
              change={portfolio.change}
              changePct={portfolio.changePct}
              below={<TodayMovers stocks={movers} />}
              actions={
                <>
                  <ToastButton variant="tertiary" icon="swap" toast={{ kind: "ok", title: "Rebalance queued" }}>Rebalance</ToastButton>
                  {top ? <SellButton basketId={top.basketId} basketName={top.basket.name} stockCount={top.basket.allocation.length} proceeds={top.value} gain={gainFromReturn(top.value, top.returnPct)} /> : null}
                </>
              }
            />
            <PortfolioBasketsTable positions={positions} />
            <RecurringBuys items={portfolio.recurring} baskets={baskets} />
          </div>
        }
        rail={
          <>
            <ExposurePanel items={exposure} stockCount={countStocks(baskets)} />
            <ActivityPanel items={portfolio.activity} />
          </>
        }
      />
    </>
  );
}
