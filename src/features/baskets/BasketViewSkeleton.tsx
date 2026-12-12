import { PerformanceChartSkeleton } from "@/components/charts/PerformanceChartSkeleton";
import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { MobileDock } from "@/components/layout/MobileDock";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { BuyPanelSkeleton } from "@/features/trading/BuyPanelSkeleton";
import { GasFree } from "@/features/trading/GasFree";
import { BasketHeroSkeleton } from "./BasketHeroSkeleton";
import { BasketStocksTableSkeleton } from "./BasketStocksTableSkeleton";

// A basket's page while it loads, laid out like BasketView: hero, chart, tabs and the buy panel (the dock on phones).
export function BasketViewSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title={<BackLink href="/baskets">Baskets</BackLink>} />
      <AppBar
        left={<BackButton href="/baskets" label="Back to baskets" />}
        right={
          <span className="-mr-3.5 flex items-center">
            <ButtonSkeleton ghost />
            <ButtonSkeleton ghost />
          </span>
        }
      />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-5 lg:gap-6">
            <BasketHeroSkeleton />
            <PerformanceChartSkeleton ranges={["1H", "1D", "1M", "1Y"]} height="lg" priced />
            <section className="flex flex-col gap-3">
              <SegmentedControlSkeleton options={["What’s inside", "Feed"]} className="self-start" />
              <BasketStocksTableSkeleton />
            </section>
          </div>
        }
        rail={<BuyPanelSkeleton />}
      />
      <MobileDock>
        <ButtonSkeleton size="lg" block>
          Buy
        </ButtonSkeleton>
        <p className="flex justify-center text-small">
          <GasFree />
        </p>
      </MobileDock>
    </SkeletonPage>
  );
}
