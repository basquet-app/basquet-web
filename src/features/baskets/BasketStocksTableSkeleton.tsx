import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";

const ROWS = 3;

// BasketStocksTable while it loads: the column header for real, then stock rows on the same grid.
export function BasketStocksTableSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="hidden grid-cols-holdings gap-6 pt-2 text-small text-ink-3 lg:grid">
        <span>Stock</span>
        <span>Weight</span>
        <span className="text-right">Price</span>
      </div>
      <ul className="flex flex-col">
        {Array.from({ length: ROWS }, (_, i) => (
          <li key={i} className="divider-inset-13 grid grid-cols-fill-auto items-center gap-4 py-3.5 lg:grid-cols-holdings lg:gap-6">
            <div className="flex min-w-0 items-center gap-3">
              <Skeleton className="size-10 flex-none rounded-full" />
              <div className="min-w-0 flex-1">
                <SkeletonText className="w-32" />
                <SkeletonText className="w-16 text-small" />
              </div>
            </div>
            <div className="hidden items-center gap-2.5 lg:flex">
              <Skeleton className="size-5 rounded-full" />
              <SkeletonText className="w-9" />
            </div>
            <div className="flex flex-col items-end">
              <SkeletonText className="w-16" />
              <SkeletonText className="w-14 text-small" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
