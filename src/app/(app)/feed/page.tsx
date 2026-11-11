import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LeaderboardPanel } from "@/components/social/LeaderboardPanel";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { listTrendingBaskets } from "@/services/catalog";
import { listFollowing, listLeaders, listPosts } from "@/services/social";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const [posts, leaders, trending, following] = await Promise.all([listPosts(), listLeaders(4), listTrendingBaskets(3), listFollowing()]);
  // Faces for the people you follow, plus post authors so a new follow shows up straight away.
  const people = [...following, ...posts.map((p) => p.author)];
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
