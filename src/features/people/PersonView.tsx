import { notFound } from "next/navigation";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBar } from "@/components/navigation/TopBar";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileTabs } from "./ProfileTabs";
import { listBasketsBy, listTrendingBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";
import { getMyRank, getProfile, listBasketsHeldBy, listPostsBy } from "@/services/social";

// Someone's profile: who they are and how they're doing, then their posts and baskets.
type PersonViewProps = { params: PageProps<"/people/[handle]">["params"] };

export async function PersonView({ params }: PersonViewProps) {
  const { handle } = await params;
  const profile = await getProfile(handle);
  if (!profile) notFound();
  const { person, followers } = profile;
  const [me, rank, posts, created, held, trending] = await Promise.all([
    getCurrentUser(),
    getMyRank(handle),
    listPostsBy(handle),
    listBasketsBy(handle),
    listBasketsHeldBy(handle),
    listTrendingBaskets(3),
  ]);
  return (
    <>
      <TopBar title={<BackLink href="/feed">Feed</BackLink>} />
      <AppBar left={<BackButton href="/feed" label="Back to feed" />} />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-10">
            <ProfileHeader person={person} rank={rank} followers={followers} created={created.length} held={held.length} />
            <ProfileTabs posts={posts} created={created} held={held} mine={handle === me.handle} first={person.name.split(" ")[0] ?? person.name} />
          </div>
        }
        rail={<TrendingBaskets baskets={trending} />}
      />
    </>
  );
}
