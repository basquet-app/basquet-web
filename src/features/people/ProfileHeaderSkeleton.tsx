import { SkeletonText } from "@/components/data-display/SkeletonText";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

export function ProfileHeaderSkeleton() {
  return (
    <section className="profile-cover flex flex-col gap-5 rounded-lg p-4 sm:gap-6 sm:p-6">
      <div className="flex items-center gap-3 sm:gap-4">
        <AvatarSkeleton size="2xl" className="size-14 sm:size-18" />
        <div className="min-w-0 flex-1">
          <SkeletonText className="w-36 max-w-full text-title sm:text-heading" />
          <SkeletonText className="mt-0.5 w-24 text-control" />
        </div>
        <ButtonSkeleton size="sm" ghost />
      </div>
      <div className="flex justify-between sm:justify-start sm:gap-8">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="flex flex-col gap-0.5">
            <SkeletonText className="w-6 text-section" />
            <SkeletonText className="w-12 text-caption sm:text-small" />
          </div>
        ))}
      </div>
    </section>
  );
}
