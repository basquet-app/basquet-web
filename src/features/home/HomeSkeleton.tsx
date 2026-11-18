import { PerformanceChartSkeleton } from "@/components/charts/PerformanceChartSkeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TrendingBasketsSkeleton } from "@/components/market/TrendingBasketsSkeleton";
import { MainAppBarSkeleton } from "@/components/navigation/MainAppBarSkeleton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { PortfolioHeaderSkeleton } from "@/components/wallet/PortfolioHeaderSkeleton";
import { HomeBasketsSkeleton } from "./HomeBasketsSkeleton";
import { LiveTradesSkeleton } from "./LiveTradesSkeleton";

const RANGES = ["1H", "1D", "1M", "1Y", "ALL"];

// Home while it loads, phone and desktop, laid out like HomePage and HomeMobile.
export function HomeSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title={<SkeletonText className="w-44 text-title" />} />
      <MainAppBarSkeleton />
      <div className="flex flex-col gap-8 pt-2 lg:hidden">
        <PerformanceChartSkeleton
          ranges={RANGES}
          header={<PortfolioHeaderSkeleton />}
          rangeAction={
            <ButtonSkeleton size="sm" icon>
              Deposit
            </ButtonSkeleton>
          }
        />
        <HomeBasketsSkeleton />
        <LiveTradesSkeleton size="md" />
        <TrendingBasketsSkeleton size="md" />
      </div>
      <TwoColumn
        className="hidden lg:grid"
        main={
          <div className="flex flex-col gap-10">
            <section>
              <PerformanceChartSkeleton ranges={RANGES} header={<PortfolioHeaderSkeleton />} />
            </section>
            <HomeBasketsSkeleton />
          </div>
        }
        rail={
          <>
            <LiveTradesSkeleton />
            <TrendingBasketsSkeleton />
          </>
        }
      />
    </SkeletonPage>
  );
}
