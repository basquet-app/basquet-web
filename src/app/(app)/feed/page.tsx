import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LeaderboardPanel } from "@/components/social/LeaderboardPanel";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { listTrendingBaskets } from "@/services/catalog";
import { listAllPeople, listLeaders, listPosts } from "@/services/social";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const [posts, leaders, trending, people] = await Promise.all([listPosts(), listLeaders(4), listTrendingBaskets(3), listAllPeople()]);
  return (
    <>
      <TopBar title="Feed" />
      <TwoColumn
        airy
        mobileRail="hidden"
        main={<FeedTimeline initialPosts={posts} people={people} />}
        rail={
          <>
            <LeaderboardPanel leaders={leaders} />
            <TrendingBaskets baskets={trending} />
          </>
        }
      />
    </>
  );
}
