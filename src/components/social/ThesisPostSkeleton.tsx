import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";

// ThesisPost while it loads: face with name and action line, the note, the basket inset, then reactions; lines between posts.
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
      <div className="text-lead">
        {lines === 2 ? <SkeletonText /> : null}
        <SkeletonText className="w-3/5" />
      </div>
      <div className="flex items-center gap-3 rounded-md bg-glass-2 p-3">
        <SpheresSkeleton size={28} />
        <div className="flex flex-col gap-1">
          <SkeletonText className="w-28" />
          <SkeletonText className="w-20 text-small" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Skeleton className="h-8 w-12 rounded-full" />
        <Skeleton className="size-8 rounded-full" />
      </div>
    </article>
  );
}
