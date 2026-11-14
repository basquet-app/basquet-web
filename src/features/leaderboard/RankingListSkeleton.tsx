import { SkeletonText } from "@/components/data-display/SkeletonText";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";

const ROWS = 8;

// RankingList while it loads: pill switch on phones, heading and text tabs on desktop, then ranked rows.
export function RankingListSkeleton() {
  return (
    <section className="flex flex-col gap-2">
      <SegmentedControlSkeleton options={["Everyone", "Following"]} className="mt-4 mb-2 self-start lg:hidden" />
      <div className="flex flex-wrap items-center justify-between gap-3 max-lg:hidden">
        <h2 className="text-title">Ranking</h2>
        <div className="flex items-center gap-4 text-control font-semibold">
          <SkeletonText>Everyone</SkeletonText>
          <SkeletonText>Following</SkeletonText>
        </div>
      </div>
      <ol className="-mx-3 flex flex-col">
        {Array.from({ length: ROWS }, (_, i) => (
          <li key={i} className="flex items-center gap-3 px-3 py-3">
            <div className="flex w-7 flex-none flex-col items-center gap-0.5">
              <Skeleton className="size-7 rounded-full" />
            </div>
            <AvatarSkeleton size="md" />
            <div className="min-w-0 flex-1">
              <SkeletonText className="w-32" />
              <div className="mt-0.5 flex items-center gap-1.5 text-small">
                <SpheresSkeleton size={20} />
                <SkeletonText className="w-24" />
              </div>
            </div>
            <SkeletonText className="w-14 text-control" />
          </li>
        ))}
      </ol>
    </section>
  );
}
