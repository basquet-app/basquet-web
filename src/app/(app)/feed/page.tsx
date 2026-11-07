import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LeaderboardPanel } from "@/components/social/LeaderboardPanel";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { listTrendingBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";
import { getDraftSubject, listLeaders, listPosts } from "@/services/social";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const [me, posts, leaders, trending, draftAbout] = await Promise.all([getCurrentUser(), listPosts(), listLeaders(4), listTrendingBaskets(3), getDraftSubject()]);
  return (
    <>
      <TopBar title="Feed" />
      <TwoColumn
        railWidth="xs"
        airy
        mobileRail="hidden"
        main={<FeedTimeline me={me} initialPosts={posts} draftAbout={draftAbout} />}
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
