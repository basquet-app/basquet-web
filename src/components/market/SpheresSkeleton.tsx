import { Skeleton } from "@/components/data-display/Skeleton";
import { cn } from "@/lib/cn";
import { STOCK_ICON_SIZES, type StockIconSize } from "./stock-icon-sizes";

type SpheresSkeletonProps = {
  count?: number;
  size?: StockIconSize;
};

// Overlapping circles where a basket's stock icons go, ringed like Spheres so the overlap reads the same.
export function SpheresSkeleton({ count = 3, size = 34 }: SpheresSkeletonProps) {
  return (
    <div className="flex items-center">
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className={cn("flex-none rounded-full ring-bg not-first:-ml-2", STOCK_ICON_SIZES[size])} />
      ))}
    </div>
  );
}
