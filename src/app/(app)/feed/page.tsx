import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { listTrendingBaskets } from "@/services/catalog";
import { listFollowing, listPosts } from "@/services/social";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const [posts, trending, following] = await Promise.all([listPosts(), listTrendingBaskets(3), listFollowing()]);
  // Faces for the people you follow, plus post authors so a new follow shows up straight away.
  const people = [...following, ...posts.map((p) => p.author)];
  return (
    <>
      <TopBar title="Feed" />
      <TwoColumn
        airy
        mobileRail="hidden"
        main={<FeedTimeline initialPosts={posts} people={people} />}
        rail={<TrendingBaskets baskets={trending} />}
      />
    </>
  );
}
