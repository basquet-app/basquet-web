import { SkeletonText } from "@/components/data-display/SkeletonText";
import { Skeleton } from "@/components/data-display/Skeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

// BasketHero while it loads: stock icons with save and share, the big name, a two-line description and the maker line.
export function BasketHeroSkeleton() {
  return (
    <div className="basket-hero max-lg:flex-col max-lg:items-start">
      <Skeleton className="h-17 w-22 shrink-0 rounded-sm lg:h-32 lg:w-36" />
      <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center justify-between">
          <SkeletonText className="w-56 max-w-full text-page" />
          <div className="flex items-center max-lg:hidden">
            <ButtonSkeleton ghost />
            <ButtonSkeleton ghost />
          </div>
        </div>
        <div className="max-w-140 text-lead">
          <SkeletonText />
          <SkeletonText className="w-2/3" />
        </div>
        <div className="flex items-center gap-2">
          <AvatarSkeleton size="sm" />
          <SkeletonText className="w-40 text-small" />
        </div>
      </div>
    </div>
  );
}
