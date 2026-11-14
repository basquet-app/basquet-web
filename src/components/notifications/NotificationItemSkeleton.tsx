import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";

// NotificationItem while it loads: tinted icon circle, title and body lines, the time on the right.
export function NotificationItemSkeleton() {
  return (
    <div className="flex items-start gap-3 px-3 py-3">
      <Skeleton className="size-10 flex-none rounded-full" />
      <div className="min-w-0 flex-1">
        <SkeletonText className="w-44 text-control" />
        <SkeletonText className="w-60 text-small" />
      </div>
      <div className="flex flex-none flex-col items-end gap-1.5 pt-0.5">
        <SkeletonText className="w-6 text-caption" />
      </div>
    </div>
  );
}
