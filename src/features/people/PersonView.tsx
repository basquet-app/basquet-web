import { notFound } from "next/navigation";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBar } from "@/components/navigation/TopBar";
import { TRENDING_ROWS, TrendingBaskets } from "@/components/market/TrendingBaskets";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileTabs } from "./ProfileTabs";
import { listBasketsBy, listTrendingBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";
import { getMyRank, getProfile, listBasketsHeldBy, listBlocked, listPostsBy } from "@/services/social";

// Someone's profile: who they are and how they're doing, then their posts and baskets.
type PersonViewProps = { params: PageProps<"/people/[handle]">["params"] };

export async function PersonView({ params }: PersonViewProps) {
  const { handle } = await params;
  const profile = await getProfile(handle);
  if (!profile) notFound();
  const { person, followers, following, xHandle } = profile;
  const [me, rank, posts, created, held, trending, blocked] = await Promise.all([
    getCurrentUser(),
    getMyRank(handle),
    listPostsBy(handle),
    listBasketsBy(handle),
    listBasketsHeldBy(handle),
    listTrendingBaskets(TRENDING_ROWS),
    listBlocked(),
  ]);
  return (
    <>
      <TopBar title={<BackLink href="/feed">Feed</BackLink>} />
      <AppBar left={<BackButton href="/feed" label="Back to feed" />} />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-6">
            <ProfileHeader
              person={person}
              xHandle={xHandle}
              rank={rank}
              followers={followers}
              following={following}
              created={created.length}
              held={held.length}
              mine={handle === me.handle}
              blocked={blocked.includes(handle)}
            />
            <ProfileTabs posts={posts} created={created} held={held} mine={handle === me.handle} first={person.name.split(" ")[0] ?? person.name} />
          </div>
        }
        rail={<TrendingBaskets baskets={trending} />}
      />
    </>
  );
}
