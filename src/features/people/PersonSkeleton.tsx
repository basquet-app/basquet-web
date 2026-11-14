import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TrendingBasketsSkeleton } from "@/components/market/TrendingBasketsSkeleton";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ThesisPostSkeleton } from "@/components/social/ThesisPostSkeleton";
import { ProfileHeaderSkeleton } from "./ProfileHeaderSkeleton";

const POSTS = 3;

// Someone's profile while it loads, laid out like PersonView.
export function PersonSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title={<BackLink href="/feed">Feed</BackLink>} />
      <AppBar left={<BackButton href="/feed" label="Back to feed" />} />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-10">
            <ProfileHeaderSkeleton />
            <section className="flex flex-col gap-3">
              <SegmentedControlSkeleton options={["Posts", "Created", "Holding"]} className="self-start" />
              <section className="flex flex-col">
                {Array.from({ length: POSTS }, (_, i) => (
                  <ThesisPostSkeleton key={i} />
                ))}
              </section>
            </section>
          </div>
        }
        rail={<TrendingBasketsSkeleton />}
      />
    </SkeletonPage>
  );
}
