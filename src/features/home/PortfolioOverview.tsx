import type { Series } from "@/types/chart";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { allTrades } from "@/lib/trade-marks";
import type { Portfolio } from "@/types/portfolio";

type PortfolioOverviewProps = {
  portfolio: Portfolio;
  series: Series;
};

export function PortfolioOverview({ portfolio, series }: PortfolioOverviewProps) {
  // Open on the page like Portfolio; Deposit lives in the top bar.
  return (
    <section>
      <PerformanceChart
        label="Portfolio value"
        series={series}
        defaultRange="1Y"
        tipValue
        current={portfolio.value}
        trades={allTrades(portfolio.tradeHistory)}
        header={<PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />}
      />
    </section>
  );
}
