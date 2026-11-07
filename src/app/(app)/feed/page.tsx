import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { listTrendingBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";
import { listPosts } from "@/services/social";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const [me, posts, trending] = await Promise.all([getCurrentUser(), listPosts(), listTrendingBaskets(3)]);
  return (
    <>
      <TopBar title="Feed" />
      <TwoColumn
        railWidth="xs"
        airy
        mobileRail="hidden"
        main={<FeedTimeline me={me} initialPosts={posts} />}
        rail={<TrendingBaskets baskets={trending} />}
      />
    </>
  );
}
