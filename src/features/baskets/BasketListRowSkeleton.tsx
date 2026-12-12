import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";

// BasketListRow while it loads, on the same column grid (the Buy column stays empty).
export function BasketListRowSkeleton() {
  return (
    <li className="divider-inset-24">
      <div className="my-1 grid grid-cols-fill-auto items-center gap-4 px-3 py-2 sm:grid-cols-basket-list sm:gap-3 sm:py-2.5 @min-[740px]:gap-6">
        <div className="flex min-w-0 items-center gap-4">
          <Skeleton className="size-12 flex-none rounded-sm" />
          <div className="min-w-0 flex-1">
            <SkeletonText className="w-36" />
            <SkeletonText className="w-28 text-small" />
          </div>
        </div>
        <SkeletonText className="ml-auto w-8 text-small max-sm:hidden" />
        <Skeleton className="h-9 rounded-sm max-sm:hidden" />
        <SkeletonText className="ml-auto w-16 text-small" />
        <span className="max-sm:hidden" />
      </div>
    </li>
  );
}
