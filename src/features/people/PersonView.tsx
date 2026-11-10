import { notFound } from "next/navigation";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBar } from "@/components/navigation/TopBar";
import { LeaderboardPanel } from "@/components/social/LeaderboardPanel";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileTabs } from "./ProfileTabs";
import { hashString } from "@/lib/identity";
import { getBasketsByIds, listBasketsBy } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";
import { getMyRank, getPerson, listBasketIdsHeldBy, listLeaders, listPostsBy } from "@/services/social";

// Someone's profile: who they are and how they're doing, then their posts and baskets.
type PersonViewProps = { params: PageProps<"/people/[handle]">["params"] };

export async function PersonView({ params }: PersonViewProps) {
  const { handle } = await params;
  const person = await getPerson(handle);
  if (!person) notFound();
  const [me, rank, posts, created, heldIds, leaders] = await Promise.all([
    getCurrentUser(),
    getMyRank(handle),
    listPostsBy(handle),
    listBasketsBy(handle),
    listBasketIdsHeldBy(handle),
    listLeaders(4),
  ]);
  const held = await getBasketsByIds(heldIds);
  // Dummy count until profiles come from the API.
  const followers = 40 + (hashString(handle) % 900);
  return (
    <>
      <TopBar title={<BackLink href="/feed">Feed</BackLink>} />
      <AppBar left={<BackButton href="/feed" label="Back to feed" />} />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-8">
            <ProfileHeader
              person={person}
              rank={rank}
              stats={[
                { label: "followers", value: followers },
                { label: "created", value: created.length },
                { label: "holding", value: held.length },
              ]}
            />
            <ProfileTabs posts={posts} created={created} held={held} mine={handle === me.handle} first={person.name.split(" ")[0] ?? person.name} />
          </div>
        }
        rail={<LeaderboardPanel leaders={leaders} />}
      />
    </>
  );
}
