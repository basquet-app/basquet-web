import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import type { Portfolio } from "@/types/portfolio";

type PortfolioOverviewProps = {
  portfolio: Portfolio;
  series: Record<string, number[]>;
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
        header={<PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />}
      />
    </section>
  );
}
