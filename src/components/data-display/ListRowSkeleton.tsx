import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Skeleton } from "./Skeleton";
import { SkeletonText } from "./SkeletonText";

type ListRowSkeletonProps = {
  /** What sits before the text; a 40px circle by default, like ListRow's icon. */
  leading?: ReactNode;
  end?: ReactNode;
  compact?: boolean;
  className?: string;
};

// ListRow while it loads: same height, inset divider and two text lines.
export function ListRowSkeleton({ leading, end, compact = false, className }: ListRowSkeletonProps) {
  return (
    <div className={cn("divider-inset-17 flex min-h-15 items-center gap-3 px-4 py-2.5", className)}>
      {leading ?? <Skeleton className="size-10 flex-none rounded-full" />}
      <div className="min-w-0 flex-1">
        <SkeletonText className={cn("w-36", !compact && "text-lead")} />
        <SkeletonText className="w-48 text-small" />
      </div>
      {end}
    </div>
  );
}
