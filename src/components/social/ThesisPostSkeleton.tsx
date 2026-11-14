import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

// ThesisPost while it loads: face, name line with the options button, the note, the trade line and reactions.
export function ThesisPostSkeleton({ lines = 1 }: { lines?: 1 | 2 }) {
  return (
    <article className="relative flex gap-3 py-5 max-sm:not-first:border-t max-sm:not-first:border-line sm:divider-inset-13">
      <AvatarSkeleton className="max-sm:hidden" />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div>
          <div className="flex min-h-9 items-center gap-2.5 sm:items-start">
            <AvatarSkeleton size="md" className="sm:hidden" />
            <div className="min-w-0 flex-1 sm:pt-0.5">
              <SkeletonText className="w-40" />
            </div>
            <ButtonSkeleton size="sm" ghost className="-mr-2" />
          </div>
          <div className="mt-2 text-lead sm:mt-1">
            {/* A short note still wraps to two lines on a phone. */}
            <SkeletonText className={lines === 1 ? "sm:hidden" : undefined} />
            <SkeletonText className="w-3/5" />
          </div>
        </div>
        <div className="flex items-center gap-2 self-start text-small">
          <SpheresSkeleton size={20} />
          <SkeletonText className="w-40" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-7 w-12 rounded-full" />
          <Skeleton className="h-7 w-12 rounded-full" />
          {/* The hover-only reaction picker still holds its 32px. */}
          <span className="size-8" />
        </div>
      </div>
    </article>
  );
}
