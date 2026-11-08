import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { DepositButton } from "@/components/wallet/DepositButton";
import type { Basket } from "@/types/basket";
import type { Portfolio, PortfolioPosition } from "@/types/portfolio";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { HomeBaskets } from "./HomeBaskets";

type HomeMobileProps = {
  portfolio: Portfolio;
  positions: (PortfolioPosition & { basket: Basket })[];
  series: Record<string, number[]>;
  trending: Basket[];
};

// Phone Home: balance and its chart like desktop, then your baskets and what's trending.
export function HomeMobile({ portfolio, positions, series, trending }: HomeMobileProps) {
  return (
    <>
      {/* Outside the spaced column so it stays pinned and sits closer to the balance than sections sit to each other. */}
      <MainAppBar />
      <div className="flex flex-col gap-8 pt-2 lg:hidden">
        <PerformanceChart
          label="Portfolio value"
          series={series}
          defaultRange="1Y"
          tipValue
          header={<PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />}
          rangeAction={<DepositButton size="sm" />}
        />
        <HomeBaskets positions={positions} />
        <TrendingBaskets baskets={trending} size="md" />
      </div>
    </>
  );
}
