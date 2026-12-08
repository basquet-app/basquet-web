import type { Series } from "@/types/chart";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { allTrades } from "@/lib/trade-marks";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { DepositButton } from "@/components/wallet/DepositButton";
import type { Basket } from "@/types/basket";
import type { Portfolio, PortfolioPosition } from "@/types/portfolio";
import type { Post } from "@/types/social";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { LiveTrades } from "./LiveTrades";
import { AllBaskets } from "./AllBaskets";
import { HomeBaskets } from "./HomeBaskets";
import { StartCard } from "./StartCard";

type HomeMobileProps = {
  portfolio: Portfolio;
  positions: (PortfolioPosition & { basket: Basket })[];
  series: Series;
  trending: Basket[];
  trades: Post[];
  /** Every basket, listed while you own none. */
  all: Basket[];
  guest: boolean;
  /** The "Start with $5" basket, while you own none. */
  start?: Basket;
};

// Phone Home: balance and its chart like desktop, then your baskets, live trades and what's trending.
export function HomeMobile({ portfolio, positions, series, trending, trades, all, guest, start }: HomeMobileProps) {
  return (
    <>
      {/* Outside the spaced column so it stays pinned and sits closer to the balance than sections sit to each other. */}
      <MainAppBar />
      <div className="flex flex-col gap-8 pt-2 lg:hidden">
        {/* A guest's balance is always $0, so guests start at the Start card instead. */}
        {guest ? null : (
        <PerformanceChart
          label="Portfolio value"
          series={series}
          defaultRange="1Y"
          tipValue
          current={portfolio.value}
          trades={allTrades(portfolio.tradeHistory)}
          header={<PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />}
          rangeAction={<DepositButton size="sm" />}
        />
        )}
        {start ? <StartCard basket={start} guest={guest} /> : null}
        {positions.length ? <HomeBaskets positions={positions} /> : <AllBaskets baskets={all} />}
        <LiveTrades trades={trades} size="md" />
        <TrendingBaskets baskets={trending} size="md" />
      </div>
    </>
  );
}
