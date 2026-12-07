"use client";

import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/features/trading/CopyButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/data-display/EmptyState";
import { useState } from "react";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { ThesisPost } from "@/components/social/ThesisPost";
import { ThesisPostSkeleton } from "@/components/social/ThesisPostSkeleton";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useFollowing } from "@/hooks/useFollowing";
import { totalReactions } from "@/lib/reactions";
import type { Person } from "@/types/person";
import type { Post } from "@/types/social";
import { FollowingStrip } from "./FollowingStrip";
import { FollowSuggestions } from "./FollowSuggestions";
import { useMyPosts } from "./my-posts-context";
import { useFollowingFeed } from "./useFollowingFeed";

type FeedTimelineProps = {
  initialPosts: Post[];
  /** Everyone the app knows, for the faces of the people you follow. */
  people: Person[];
};

// Everyone first: a new account follows nobody, so Following would open empty.
const TABS = ["Everyone", "Following", "Top"];

// Posts come from buys and sells (with an optional note), so the feed itself has no composer.
export function FeedTimeline({ initialPosts, people }: FeedTimelineProps) {
  const [tab, setTab] = useState(TABS[0]);
  const [person, setPerson] = useState<string | null>(null);
  const me = useCurrentUser().handle;
  const { items: following } = useFollowing();
  const { posts: mine } = useMyPosts();
  const onFollowing = tab === "Following";
  const feed = useFollowingFeed(onFollowing, following);
  // Following comes from the server (people you follow, not you); a face in the strip narrows any tab to that one person.
  const source = onFollowing ? (feed.posts ?? []) : [...mine, ...initialPosts];
  const posts = person ? source.filter((p) => p.author.handle === person) : source;
  const visible = tab === "Top" ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;
  const faces = following.flatMap((h) => people.find((p) => p.handle === h) ?? []);
  // People posting lately whom you don't follow yet, for the empty Following tab.
  const suggested = [...new Map(initialPosts.map((p) => [p.author.handle, p.author])).values()].filter((p) => p.handle && p.handle !== me && !following.includes(p.handle)).slice(0, 3);

  return (
    <div className="flex flex-col gap-4">
      <MainAppBar title="Feed" />
      <FollowingStrip people={faces} selected={person} onSelect={setPerson} />
      <SegmentedControl label="Feed" options={TABS} value={tab} onChange={setTab} />
      <section aria-label="Posts" className="flex flex-col">
        {visible.map((post) => (
          <ThesisPost key={post.id} post={post} action={<CopyButton subject={post.subject} authorHandle={post.author.handle} />} />
        ))}
        {onFollowing && feed.posts === null ? (
          <>
            <ThesisPostSkeleton />
            <ThesisPostSkeleton lines={2} />
          </>
        ) : visible.length ? null : (
          <div className="py-10">
            {onFollowing && feed.failed ? (
              <EmptyState kind="err" icon="users" title="Couldn’t load Following" description="Check your connection and try again." actions={<Button variant="tertiary" size="sm" onClick={feed.retry}>Try again</Button>} />
            ) : person ? (
              <EmptyState kind="info" icon="users" title="No posts yet" description={`Nothing from @${person} here. Click their photo again to see everyone.`} actions={<Button variant="tertiary" size="sm" onClick={() => setPerson(null)}>Show everyone</Button>} />
            ) : onFollowing ? (
              <EmptyState kind="info" icon="users" title="Follow people to fill this up" description="Their trades and notes show up here." actions={suggested.length ? undefined : <Button variant="tertiary" size="sm" onClick={() => setTab(TABS[0])}>See everyone</Button>}>
                {suggested.length ? <FollowSuggestions people={suggested} /> : null}
              </EmptyState>
            ) : (
              <EmptyState kind="info" icon="users" title="No posts yet" description="Buys, sells and notes from everyone on Basquet show up here. Buy a basket and say why to start it off." actions={<ButtonLink href="/baskets" icon="basket">Explore baskets</ButtonLink>} />
            )}
          </div>
        )}
      </section>
    </div>
  );
}
