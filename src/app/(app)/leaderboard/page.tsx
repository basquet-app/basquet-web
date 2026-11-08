import type { Metadata } from "next";
import { AppBar } from "@/components/navigation/AppBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TopBar } from "@/components/navigation/TopBar";
import { ToastButton } from "@/components/toasts/ToastButton";
import { HowRankingWorks } from "@/features/leaderboard/HowRankingWorks";
import { RankHero } from "@/features/leaderboard/RankHero";
import { RankingList } from "@/features/leaderboard/RankingList";
import { getCurrentUser } from "@/services/session";
import { getLeaderboardStats, getMyRank, listAroundMe, listFollowingLeaders, listLeaders } from "@/services/social";

export const metadata: Metadata = { title: "Leaderboard" };

// Your rank, the full ranking and how ranking works.
export default async function LeaderboardPage() {
  const me = await getCurrentUser();
  const [leaders, mine, stats, around, following] = await Promise.all([
    listLeaders(),
    getMyRank(me.handle),
    getLeaderboardStats(),
    listAroundMe(me.handle),
    listFollowingLeaders(me.handle),
  ]);
  const ahead = mine ? around.find((l) => l.rank === mine.rank - 1) : undefined;
  return (
    <>
      <TopBar title="Leaderboard" />
      <AppBar
        left={<h1 className="text-page">Leaderboard</h1>}
        right={<ToastButton variant="ghost" icon="share" aria-label="Share leaderboard" toast={{ kind: "ok", title: "Link copied" }} />}
      />
      <TwoColumn
        className="xl:gap-x-12"
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-8 lg:gap-10">
            {mine ? <div className="max-lg:hidden"><RankHero mine={mine} ahead={ahead} investors={stats.investors} /></div> : null}
            <RankingList top={leaders} around={around} following={following} myHandle={me.handle} />
          </div>
        }
        rail={
          <>
            <HowRankingWorks />
          </>
        }
      />
    </>
  );
}
