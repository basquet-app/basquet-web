import { GiftButton } from "@/features/gifts/GiftButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { DepositButton } from "@/components/wallet/DepositButton";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { ToastButton } from "@/components/toasts/ToastButton";
import type { Portfolio } from "@/types/portfolio";

type PortfolioOverviewProps = {
  portfolio: Portfolio;
  series: Record<string, number[]>;
};

export function PortfolioOverview({ portfolio, series }: PortfolioOverviewProps) {
  // Open on the page like Portfolio: no panel around the chart and actions.
  return (
    <section>
      <PerformanceChart
        label="Portfolio value"
        series={series}
        defaultRange="1Y"
        tipValue
        header={<PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />}
      />
      <div className="mt-5 flex flex-wrap gap-2.5">
        <ButtonLink href="/baskets" icon="plus">Buy</ButtonLink>
        <DepositButton variant="tertiary" />
        <GiftButton variant="tertiary">Gift</GiftButton>
        <ToastButton variant="tertiary" icon="swap" toast={{ kind: "ok", title: "Rebalance queued", description: "Your baskets reset to target weights in a few minutes." }}>
          Rebalance
        </ToastButton>
      </div>
    </section>
  );
}
