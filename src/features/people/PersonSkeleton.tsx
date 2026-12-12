import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TrendingBasketsSkeleton } from "@/components/market/TrendingBasketsSkeleton";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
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
          <div className="flex flex-col gap-6">
            <ProfileHeaderSkeleton />
            <section className="flex flex-col gap-2">
              <SegmentedControlSkeleton options={["Posts", "Created", "Holding"]} className="self-start" />
              <section className="divide-y divide-line">
                {Array.from({ length: POSTS }, (_, i) => (
                  <article key={i} className="flex gap-3 py-4 sm:gap-4 sm:py-5">
                    <AvatarSkeleton className="size-12" />
                    <div className="flex flex-1 flex-col gap-1">
                      <SkeletonText className="w-40 text-lead" />
                      <SkeletonText className="w-32 text-small" />
                      <AvatarSkeleton className="mt-1 size-8" />
                    </div>
                  </article>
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
