import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";

// PortfolioHeader while it loads: its label for real, then the big balance and the change as bars.
export function PortfolioHeaderSkeleton({ label = "Total balance" }: { label?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 text-control font-medium text-ink-2">
        {label}
        <Skeleton className="size-8 rounded-full" />
      </div>
      <SkeletonText className="w-52 text-display-xl" />
      <SkeletonText className="w-40 text-control" />
    </div>
  );
}
