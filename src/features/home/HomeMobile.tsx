import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { DepositButton } from "@/components/wallet/DepositButton";
import type { Basket } from "@/types/basket";
import type { Portfolio, PortfolioPosition } from "@/types/portfolio";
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
    <div className="flex flex-col gap-8 lg:hidden">
      <PerformanceChart
        label="Portfolio value"
        series={series}
        defaultRange="1Y"
        tipValue
        header={
          <div className="flex w-full items-start justify-between gap-3">
            <PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />
            <DepositButton compact size="sm" />
          </div>
        }
      />
      <HomeBaskets positions={positions} />
      <TrendingBaskets baskets={trending} size="md" />
    </div>
  );
}
