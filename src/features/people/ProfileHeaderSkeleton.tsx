import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonWords } from "@/components/data-display/SkeletonWords";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

const STATS = 4;

// ProfileHeader while it loads: photo, name and handle, Follow and options, then the row of numbers.
export function ProfileHeaderSkeleton() {
  return (
    <section className="flex flex-col gap-6 border-b border-glass-3 pb-10">
      <div className="flex items-center gap-4 sm:gap-5">
        <AvatarSkeleton size="2xl" />
        <div className="min-w-0 flex-1">
          {/* A sample name as bars: a full name wraps beside Follow on desktop, as the real one does. */}
          <p className="text-page sm:text-page-lg">
            <SkeletonWords>Jordan Hayes</SkeletonWords>
          </p>
          <SkeletonText className="w-28 text-lead" />
        </div>
        <ButtonSkeleton className="min-w-32 max-sm:hidden">Follow</ButtonSkeleton>
        <ButtonSkeleton size="sm" ghost className="-mr-2" />
      </div>
      <div className="flex flex-wrap gap-x-10 gap-y-4">
        {Array.from({ length: STATS }, (_, i) => (
          <div key={i} className="flex flex-col">
            <SkeletonText className="w-14 text-small" />
            <SkeletonText className="w-10 text-title" />
          </div>
        ))}
      </div>
      <ButtonSkeleton block className="sm:hidden">
        Follow
      </ButtonSkeleton>
    </section>
  );
}
