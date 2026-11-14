import { ListRowSkeleton } from "@/components/data-display/ListRowSkeleton";
import { SectionHead } from "@/components/data-display/SectionHead";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { ExposurePanelSkeleton } from "./ExposurePanelSkeleton";
import { RecurringBuysSkeleton } from "./RecurringBuysSkeleton";
import { TodayMoversSkeleton } from "./TodayMoversSkeleton";

const ROWS = 3;

// PortfolioMobile while it loads: total, movers, basket rows, recurring buys and the stock breakdown.
export function PortfolioMobileSkeleton() {
  return (
    <div className="flex flex-col gap-6 lg:hidden">
      <div className="flex flex-col gap-2">
        <span className="text-small text-ink-2">Total value</span>
        <SkeletonText className="w-52 text-display-xl" />
        <SkeletonText className="w-40 text-control" />
      </div>
      <TodayMoversSkeleton />
      <section className="flex flex-col gap-3">
        <SectionHead title="Baskets" />
        <div className="-mx-2 flex flex-col">
          {Array.from({ length: ROWS }, (_, i) => (
            <ListRowSkeleton
              key={i}
              className="px-2"
              leading={<SpheresSkeleton size={32} />}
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
