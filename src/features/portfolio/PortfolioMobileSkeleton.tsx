import { ListRowSkeleton } from "@/components/data-display/ListRowSkeleton";
import { SectionHead } from "@/components/data-display/SectionHead";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { Skeleton } from "@/components/data-display/Skeleton";
import { PerformanceChartSkeleton } from "@/components/charts/PerformanceChartSkeleton";
import { PortfolioHeaderSkeleton } from "@/components/wallet/PortfolioHeaderSkeleton";
import { ExposurePanelSkeleton } from "./ExposurePanelSkeleton";
import { RecurringBuysSkeleton } from "./RecurringBuysSkeleton";
import { TodayMoversSkeleton } from "./TodayMoversSkeleton";

const ROWS = 3;

// PortfolioMobile while it loads: total, movers, basket rows, recurring buys and the stock breakdown.
export function PortfolioMobileSkeleton() {
  return (
    <div className="flex flex-col gap-6 lg:hidden">
      <PerformanceChartSkeleton ranges={["1H", "1D", "1M", "1Y", "ALL"]} header={<PortfolioHeaderSkeleton />} />
      <TodayMoversSkeleton />
      <section className="flex flex-col gap-3">
        <SectionHead title="Baskets" />
        <div className="-mx-2 flex flex-col">
          {Array.from({ length: ROWS }, (_, i) => (
            <ListRowSkeleton
              key={i}
              className="px-2"
              leading={<Skeleton className="size-12 flex-none rounded-sm" />}
              end={
                <div className="flex flex-col items-end">
                  <SkeletonText className="w-16" />
                  {/* Delta is an inline box here, so its line keeps the body line height. */}
                  <SkeletonText className="h-5.5 w-14 text-small" />
                </div>
              }
            />
          ))}
        </div>
      </section>
      <RecurringBuysSkeleton />
      <ExposurePanelSkeleton />
    </div>
  );
}
