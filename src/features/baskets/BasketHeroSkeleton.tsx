import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

// BasketHero while it loads: stock icons with save and share, the big name, a two-line description and the maker line.
export function BasketHeroSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <SpheresSkeleton size={32} />
        <span className="flex-1" />
        <div className="flex items-center max-lg:hidden">
          <ButtonSkeleton ghost />
          <ButtonSkeleton ghost />
        </div>
      </div>
      <SkeletonText className="w-64 text-page sm:text-page-lg" />
      <div className="max-w-140 text-lead">
        <SkeletonText />
        <SkeletonText className="w-2/3" />
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small">
        <AvatarSkeleton size="sm" />
        <SkeletonText className="w-40" />
      </div>
    </div>
  );
}
