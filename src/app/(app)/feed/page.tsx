import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TRENDING_ROWS, TrendingBaskets } from "@/components/market/TrendingBaskets";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { listTrendingBaskets } from "@/services/catalog";
import { listPosts } from "@/services/social";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const [posts, trending] = await Promise.all([listPosts(), listTrendingBaskets(TRENDING_ROWS)]);
  return (
    <>
      <TopBar title="Feed" />
      <TwoColumn
        airy
        mobileRail="hidden"
        main={<FeedTimeline initialPosts={posts} />}
        rail={<TrendingBaskets baskets={trending} />}
      />
    </>
  );
}
