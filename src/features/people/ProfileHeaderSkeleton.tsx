import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonWords } from "@/components/data-display/SkeletonWords";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

const STATS = 5;

// ProfileHeader while it loads: photo, name and handle, Follow and options, then the row of numbers.
export function ProfileHeaderSkeleton() {
  return (
    <section className="flex flex-col gap-5 border-b border-line pb-8">
      <div className="flex items-center gap-4">
        <AvatarSkeleton size="xl" />
        <div className="min-w-0 flex-1">
          <p className="text-heading">
            <SkeletonWords>Jordan Hayes</SkeletonWords>
          </p>
          <SkeletonText className="w-28" />
        </div>
        <ButtonSkeleton className="min-w-32 max-sm:hidden">Follow</ButtonSkeleton>
        <ButtonSkeleton size="sm" ghost className="-mr-2" />
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {Array.from({ length: STATS }, (_, i) => (
          <SkeletonText key={i} className="w-24" />
        ))}
      </div>
      <ButtonSkeleton block className="sm:hidden">
        Follow
      </ButtonSkeleton>
    </section>
  );
}
