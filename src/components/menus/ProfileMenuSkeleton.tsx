import { SkeletonText } from "@/components/data-display/SkeletonText";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";

// Where the account button sits at the foot of the sidebar, before we know who you are.
export function ProfileMenuSkeleton() {
  return (
    <div className="flex w-full items-center gap-2.5 p-2">
      <AvatarSkeleton size="md" />
      <div className="min-w-0 flex-1">
        <SkeletonText className="w-24 text-control" />
        <SkeletonText className="w-16 text-small" />
      </div>
    </div>
  );
}
