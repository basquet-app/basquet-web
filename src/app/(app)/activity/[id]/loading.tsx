import { Skeleton } from "@/components/data-display/Skeleton";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";

// An Activity detail while it loads, in the same two columns: the hero and its list, then the details card.
export default function Loading() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Activity" />
      <AppBar left={<BackButton href="/activity" label="Back to activity" />} title="Activity" />
      <TwoColumn
        className="max-w-130 pb-8 xl:max-w-none"
        main={
          <>
            <div className="flex flex-col items-center gap-3 pt-2 xl:flex-row xl:gap-5">
              <Skeleton className="size-16 rounded-full" />
              <div className="flex flex-col items-center gap-2 xl:items-start">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-10 w-40" />
              </div>
            </div>
            <Skeleton className="h-56 w-full rounded-md" />
          </>
        }
        rail={
          <div className="flex flex-col gap-3">
            <Skeleton className="h-64 w-full rounded-md" />
            <Skeleton className="h-14 w-full rounded-full" />
          </div>
        }
      />
    </SkeletonPage>
  );
}
