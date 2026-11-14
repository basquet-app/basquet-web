import { Skeleton } from "@/components/data-display/Skeleton";
import { cn } from "@/lib/cn";

type SegmentedControlSkeletonProps = {
  options: string[];
  /** The full-width track version (SegmentedControl's block). */
  block?: boolean;
  className?: string;
};

// One pill as wide as the real options, laid out with SegmentedControl's own spacing.
export function SegmentedControlSkeleton({ options, block, className }: SegmentedControlSkeletonProps) {
  return (
    <Skeleton className={cn("rounded-full", block ? "flex gap-1 p-1" : "inline-flex gap-0.5", className)}>
      {options.map((o) => (
        <span key={o} className={cn("flex h-9 items-center rounded-full px-3.5 text-small font-semibold", block && "flex-1")}>
          {o}
        </span>
      ))}
    </Skeleton>
  );
}
