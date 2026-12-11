import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonWords } from "@/components/data-display/SkeletonWords";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";

const ROWS = 3;

// PortfolioBasketsTable while it loads: heading and column labels for real, rows on the same grid.
export function PortfolioBasketsTableSkeleton() {
  return (
    <section className="flex flex-col gap-3">
      <div className="grid grid-cols-positions items-baseline gap-4">
        <h2 className="text-title">Baskets</h2>
        <span className="text-right text-small text-ink-3">Value</span>
        <span className="text-right text-small text-ink-3">Your return</span>
        <span className="text-right text-small text-ink-3">Weight</span>
      </div>
      <ul className="-mx-3 flex flex-col">
        {Array.from({ length: ROWS }, (_, i) => (
          <li key={i} className="divider-inset-26">
            <div className="my-1 grid grid-cols-positions items-center gap-4 px-3 py-2.5">
              <div className="flex min-w-0 items-center gap-3">
                <SpheresSkeleton size={32} />
                <div className="min-w-0 flex-1">
                  <SkeletonText className="w-32" />
                  <span className="block text-small">
                    <SkeletonWords>3 stocks</SkeletonWords>
                  </span>
                </div>
              </div>
              <SkeletonText className="ml-auto w-16" />
              <SkeletonText className="ml-auto w-16 text-small" />
              <div className="flex items-center justify-end gap-2">
                <Skeleton className="size-5 rounded-full" />
                <SkeletonText className="w-8 text-small" />
              </div>
              <span />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
