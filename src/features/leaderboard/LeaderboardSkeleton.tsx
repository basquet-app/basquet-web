import { HeroCardSkeleton } from "@/components/data-display/HeroCardSkeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { MainAppBarSkeleton } from "@/components/navigation/MainAppBarSkeleton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { HowRankingWorks } from "./HowRankingWorks";
import { RankingListSkeleton } from "./RankingListSkeleton";

// The Leaderboard while it loads, laid out like LeaderboardPage; How ranking works never changes, so it shows for real.
export function LeaderboardSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Leaderboard" />
      <MainAppBarSkeleton title="Leaderboard" />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-8 lg:gap-10">
            <div className="max-lg:hidden">
              <HeroCardSkeleton kicker="Your rank" title="#12 of 1,024 investors" line="Up 2 places this week. 1.4% behind Maya at #11." action={<ButtonSkeleton icon>View your basket</ButtonSkeleton>} />
            </div>
            <RankingListSkeleton />
          </div>
        }
        rail={<HowRankingWorks />}
      />
    </SkeletonPage>
  );
}
