import type { ReactNode } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { cn } from "@/lib/cn";

type PerformanceChartSkeletonProps = {
  ranges: string[];
  header?: ReactNode;
  height?: "md" | "lg";
  priced?: boolean;
  rangeAction?: ReactNode;
};

const HEIGHTS = { md: "h-42.5", lg: "h-55" };
const TICKS = 4;

// PerformanceChart's frame while it loads: header, range controls, the plot area and its date axis.
export function PerformanceChartSkeleton({ ranges, header, height = "md", priced, rangeAction }: PerformanceChartSkeletonProps) {
  const rangePicker = <SegmentedControlSkeleton options={ranges} />;
  return (
    <div className={header ? "balance-figure flex flex-col gap-4" : "flex flex-col gap-4"}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        {header ?? (
          <div className="flex flex-col gap-1">
            {priced ? <SkeletonText className="w-36 text-display" /> : null}
            <SkeletonText className={cn("w-44", priced ? "text-body" : "text-section")} />
          </div>
        )}
        {!header && !rangeAction && rangePicker}
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className={cn("w-full rounded-md", HEIGHTS[height])} />
        <div className="flex justify-between text-caption">
          {Array.from({ length: TICKS }, (_, i) => (
            <SkeletonText key={i} className="w-12" />
          ))}
        </div>
      </div>
      {(header || rangeAction) && <div className="chart-ranges">{rangePicker}{rangeAction}</div>}
    </div>
  );
}
