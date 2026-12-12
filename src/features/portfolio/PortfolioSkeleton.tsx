import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { PerformanceChartSkeleton } from "@/components/charts/PerformanceChartSkeleton";
import { PortfolioHeaderSkeleton } from "@/components/wallet/PortfolioHeaderSkeleton";
import { ActivityPanelSkeleton } from "./ActivityPanelSkeleton";
import { ExposurePanelSkeleton } from "./ExposurePanelSkeleton";
import { PortfolioBasketsTableSkeleton } from "./PortfolioBasketsTableSkeleton";
import { PortfolioMobileSkeleton } from "./PortfolioMobileSkeleton";
import { RecurringBuysSkeleton } from "./RecurringBuysSkeleton";
import { TodayMoversSkeleton } from "./TodayMoversSkeleton";

// Portfolio while it loads, phone and desktop, laid out like PortfolioPage.
export function PortfolioSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Portfolio" action={<ButtonSkeleton icon>Buy</ButtonSkeleton>} />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Portfolio" right={<ButtonSkeleton ghost className="-mr-3.5" />} />
      <PortfolioMobileSkeleton />
      <TwoColumn
        className="hidden lg:grid"
        main={
          <div className="flex flex-col gap-10">
            <section className="flex flex-col gap-5 pt-2 pb-1">
              <PerformanceChartSkeleton
                ranges={["1H", "1D", "1M", "1Y", "ALL"]}
                header={<PortfolioHeaderSkeleton label="Total value" />}
                rangeAction={<ButtonSkeleton icon size="sm">Rebalance</ButtonSkeleton>}
              />
              <TodayMoversSkeleton />
            </section>
            <PortfolioBasketsTableSkeleton />
            <RecurringBuysSkeleton />
          </div>
        }
        rail={
          <>
            <ExposurePanelSkeleton />
            <ActivityPanelSkeleton />
          </>
        }
      />
    </SkeletonPage>
  );
}
