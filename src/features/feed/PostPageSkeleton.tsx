import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ThesisPostSkeleton } from "@/components/social/ThesisPostSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

// A shared post while it loads: how the basket did since, the post, then the basket card and Buy beside it.
export function PostPageSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Post" />
      <AppBar left={<BackButton href="/feed" />} title="Post" />
      <TwoColumn
        airy
        mobileRail="last"
        main={
          <div className="flex flex-col gap-2">
            <SkeletonText className="w-56 text-lead" />
            <ThesisPostSkeleton lines={2} />
          </div>
        }
        rail={
          <div className="flex flex-col gap-3">
            <Skeleton className="h-44 rounded-lg" />
            <ButtonSkeleton size="lg" block>
              Buy
            </ButtonSkeleton>
          </div>
        }
      />
    </SkeletonPage>
  );
}
