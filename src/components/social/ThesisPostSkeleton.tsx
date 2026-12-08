import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";

// ThesisPost while it loads: face, name and action line, then the note, basket row with Copy, then reactions, indented to the name.
export function ThesisPostSkeleton({ lines = 1 }: { lines?: 1 | 2 }) {
  return (
    <article className="flex flex-col gap-3.5 py-5 first:pt-1 not-first:border-t not-first:border-line">
      <div className="flex items-center gap-3">
        <AvatarSkeleton />
        <div className="flex flex-1 flex-col gap-1">
          <SkeletonText className="w-32" />
          <SkeletonText className="w-48 text-small" />
        </div>

      </div>
      <div className="flex flex-col gap-3 pl-13">
        <div className="text-lead">
          {lines === 2 ? <SkeletonText /> : null}
          <SkeletonText className="w-3/5" />
        </div>
        <div className="flex items-center gap-3">
          <SpheresSkeleton size={28} />
          <div className="flex flex-1 flex-col gap-1">
            <SkeletonText className="w-28" />
            <SkeletonText className="w-24 text-small" />
          </div>
          <Skeleton className="h-9 w-24 rounded-full" />
        </div>
        <Skeleton className="size-8 rounded-full" />
      </div>
    </article>
  );
}
