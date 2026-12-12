import type { ReactNode } from "react";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { allTrades } from "@/lib/trade-marks";
import type { Series } from "@/types/chart";
import type { Portfolio } from "@/types/portfolio";

type PortfolioChartProps = {
  portfolio: Portfolio;
  series: Series;
  /** At the right end of the range row, e.g. Rebalance on desktop. */
  action?: ReactNode;
};

// Total value and its chart, as on Home, with your trades marked on the line.
export function PortfolioChart({ portfolio, series, action }: PortfolioChartProps) {
  return (
    <PerformanceChart
      label="Portfolio value"
      series={series}
      defaultRange="1Y"
      tipValue
      current={portfolio.value}
      trades={allTrades(portfolio.tradeHistory)}
      header={<PortfolioHeader key="portfolio-total" label="Total value" value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />}
      rangeAction={action}
    />
  );
}
