import { SkeletonText } from "@/components/data-display/SkeletonText";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";

const FACES = 5;

// FollowingStrip while it loads: ringed faces with a first name under each.
export function FollowingStripSkeleton() {
  return (
    <div className="-mx-1 flex gap-4 overflow-hidden px-1 pb-1">
      {Array.from({ length: FACES }, (_, i) => (
        <div key={i} className="flex flex-none flex-col items-center gap-1.5">
          <span className="rounded-full border-2 border-transparent p-0.5">
            <AvatarSkeleton size="xl" />
          </span>
          <SkeletonText className="w-12 text-caption" />
        </div>
      ))}
    </div>
  );
}
