import { Panel } from "@/components/data-display/Panel";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";

const ROWS = 6;

// ExposurePanel while it loads: the donut as a ring beside legend rows.
export function ExposurePanelSkeleton() {
  return (
    <Panel title="By stock">
      <div className="flex items-center gap-4">
        {/* The same ring AllocationDonut draws: 9 of its 100 units wide, centred on radius 42. */}
        <div className="grid size-36 flex-none place-items-center">
          <Skeleton className="size-33.5 rounded-full border-13 border-glass-2 bg-transparent" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          {Array.from({ length: ROWS }, (_, i) => (
            <div key={i} className="flex items-center gap-2.5 px-2 py-1.5 text-control">
              <Skeleton className="size-2 flex-none rounded-full" />
              <Skeleton className="size-6 flex-none rounded-full" />
              <SkeletonText className="w-12 flex-1" />
              <SkeletonText className="w-8" />
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
