import { PerformanceChartSkeleton } from "@/components/charts/PerformanceChartSkeleton";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

const STATS = 4;
const BASKETS = 2;

// A stock's page while it loads, laid out like StockView: icon and name, price, chart, the four numbers, then Buy through baskets.
export function StockViewSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title={<BackLink href="/baskets">Baskets</BackLink>} />
      <AppBar left={<BackButton href="/baskets" label="Back to baskets" />} />
      <TwoColumn
        mobileRail="last"
        main={
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <Skeleton className="size-11 rounded-full" />
                <div className="flex flex-col gap-1">
                  <SkeletonText className="w-40 text-title" />
                  <SkeletonText className="w-12 text-small" />
                </div>
              </div>
              <SkeletonText className="w-48 text-display" />
            </div>
            <PerformanceChartSkeleton ranges={["1H", "1D", "1M", "1Y"]} height="lg" priced />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {Array.from({ length: STATS }, (_, i) => (
                <Skeleton key={i} className="h-19 rounded-md" />
              ))}
            </div>
          </div>
        }
        rail={
          <div className="glass glass-rim flex flex-col gap-4 rounded-lg p-5 sm:p-6">
            <SkeletonText className="w-28 text-section" />
            <SkeletonText className="w-full text-small" />
            {Array.from({ length: BASKETS }, (_, i) => (
              <div key={i} className="flex items-center gap-3 py-1">
                <Skeleton className="h-6 w-14 rounded-full" />
                <SkeletonText className="flex-1" />
                <ButtonSkeleton size="sm">Buy</ButtonSkeleton>
              </div>
            ))}
            <ButtonSkeleton block>Build a basket</ButtonSkeleton>
          </div>
        }
      />
    </SkeletonPage>
  );
}
