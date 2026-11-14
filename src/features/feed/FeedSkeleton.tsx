import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TrendingBasketsSkeleton } from "@/components/market/TrendingBasketsSkeleton";
import { MainAppBarSkeleton } from "@/components/navigation/MainAppBarSkeleton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ThesisPostSkeleton } from "@/components/social/ThesisPostSkeleton";
import { FollowingStripSkeleton } from "./FollowingStripSkeleton";

// One- and two-line notes mixed, as a real feed reads.
const POSTS = [1, 2, 1, 1] as const;

// The Feed while it loads, laid out like FeedPage and FeedTimeline.
export function FeedSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Feed" />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-4">
            <MainAppBarSkeleton title="Feed" />
            <FollowingStripSkeleton />
            <SegmentedControlSkeleton options={["Everyone", "Following", "Top"]} className="self-start" />
            <section className="-mt-1 flex flex-col">
              {POSTS.map((lines, i) => (
                <ThesisPostSkeleton key={i} lines={lines} />
              ))}
            </section>
          </div>
        }
        rail={<TrendingBasketsSkeleton />}
      />
    </SkeletonPage>
  );
}
