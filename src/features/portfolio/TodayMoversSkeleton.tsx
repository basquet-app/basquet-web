import { Skeleton } from "@/components/data-display/Skeleton";

const CHIPS = 4;

// TodayMovers while it loads: its label for real, then chip-sized pills.
export function TodayMoversSkeleton() {
  return (
    <div className="flex items-center gap-3 max-lg:-mx-4 max-lg:overflow-hidden max-lg:px-4">
      <span className="flex-none text-small text-ink-3">Moving today</span>
      <div className="flex gap-1.5 lg:flex-wrap">
        {Array.from({ length: CHIPS }, (_, i) => (
          <Skeleton key={i} className="h-8 w-28 flex-none rounded-full" />
        ))}
      </div>
    </div>
  );
}
