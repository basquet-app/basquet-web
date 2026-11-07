import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LeaderboardPanel } from "@/components/social/LeaderboardPanel";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { getCurrentUser } from "@/services/session";
import { listLeaders, listPosts } from "@/services/social";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const [me, posts, leaders] = await Promise.all([getCurrentUser(), listPosts(), listLeaders(4)]);
  return (
    <>
      <TopBar title="Feed" />
      <TwoColumn
        railWidth="xs"
        airy
        mobileRail="hidden"
        main={<FeedTimeline me={me} initialPosts={posts} />}
        rail={<LeaderboardPanel leaders={leaders} />}
      />
    </>
  );
}
