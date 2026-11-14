import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

// GiftRow while it loads: face, headline and basket line, amount, and the action column.
export function GiftRowSkeleton() {
  return (
    <li className="divider-inset-13 flex items-center gap-3 py-3.5">
      <AvatarSkeleton />
      <div className="min-w-0 flex-1">
        <SkeletonText className="w-36 text-control" />
        <div className="mt-0.5 flex items-center gap-1.5 text-small">
          <SpheresSkeleton size={20} />
          <SkeletonText className="w-28" />
        </div>
      </div>
      <div className="flex flex-none flex-col items-end">
        <SkeletonText className="w-10 text-control" />
        <SkeletonText className="w-24 text-small" />
      </div>
      <div className="flex w-22 flex-none justify-end">
        <ButtonSkeleton size="sm">Claim</ButtonSkeleton>
      </div>
    </li>
  );
}
