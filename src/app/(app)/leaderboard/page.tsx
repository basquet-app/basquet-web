import type { Metadata } from "next";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TopBar } from "@/components/navigation/TopBar";
import { ToastButton } from "@/components/toasts/ToastButton";
import { HowRankingWorks } from "@/features/leaderboard/HowRankingWorks";
import { RankHero } from "@/features/leaderboard/RankHero";
import { RankingList } from "@/features/leaderboard/RankingList";
import { SeasonCountdown } from "@/features/leaderboard/SeasonCountdown";
import { getCurrentUser } from "@/services/session";
import { getMyRank, getSeason, listAroundMe, listFollowingLeaders, listLeaders } from "@/services/social";

export const metadata: Metadata = { title: "Leaderboard" };

export default async function LeaderboardPage() {
  const me = await getCurrentUser();
  const [leaders, mine, season, around, following] = await Promise.all([
    listLeaders(),
    getMyRank(me.handle),
    getSeason(),
    listAroundMe(me.handle),
    listFollowingLeaders(me.handle),
  ]);
  const ahead = mine ? around.find((l) => l.rank === mine.rank - 1) : undefined;
  return (
    <>
      <TopBar title="Leaderboard" />
      <AppBar
        left={<BackButton href="/" label="Back to home" />}
        title="Leaderboard"
        right={<ToastButton variant="tertiary" icon="share" aria-label="Share leaderboard" toast={{ kind: "ok", title: "Link copied" }} />}
      />
      <TwoColumn
        className="xl:gap-x-12"
        mobileRail="last"
        stretchRail
        main={
          <div className="flex flex-col gap-8 lg:gap-10">
            {mine ? <RankHero mine={mine} ahead={ahead} season={season} /> : null}
            <RankingList top={leaders} around={around} following={following} myHandle={me.handle} />
          </div>
        }
        rail={
          <>
            <SeasonCountdown season={season} />
            <div className="xl:mt-auto">
              <HowRankingWorks />
            </div>
          </>
        }
      />
    </>
  );
}
