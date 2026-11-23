import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";

// An Activity detail while it loads: the hero, then the rows.
export default function Loading() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Activity" />
      <AppBar left={<BackButton href="/activity" label="Back to activity" />} title="Activity" />
      <div className="flex w-full max-w-130 flex-col items-center gap-3 pt-2">
        <Skeleton className="size-16 rounded-full" />
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-10 w-40" />
        <Skeleton className="mt-3 h-48 w-full rounded-md" />
      </div>
    </SkeletonPage>
  );
}
