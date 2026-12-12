"use client";

import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/features/trading/CopyButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/data-display/EmptyState";
import { useState } from "react";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { FeedRow } from "@/components/social/FeedRow";
import { ThesisPostSkeleton } from "@/components/social/ThesisPostSkeleton";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useFollowing } from "@/hooks/useFollowing";
import { totalReactions } from "@/lib/reactions";
import type { Post } from "@/types/social";
import { FollowSuggestions } from "./FollowSuggestions";
import { useMyPosts } from "./my-posts-context";
import { useFollowingFeed } from "./useFollowingFeed";

type FeedTimelineProps = {
  initialPosts: Post[];
};

// Everyone first: a new account follows nobody, so Following would open empty.
const TABS = ["Everyone", "Following", "Top"];

// Posts come from buys and sells (with an optional note), so the feed itself has no composer.
export function FeedTimeline({ initialPosts }: FeedTimelineProps) {
  const [tab, setTab] = useState(TABS[0]);
  const me = useCurrentUser().handle;
  const { items: following } = useFollowing();
  const { posts: mine } = useMyPosts();
  const onFollowing = tab === "Following";
  const feed = useFollowingFeed(onFollowing, following);
  // Following comes from the server: people you follow, not you.
  const source = onFollowing ? (feed.posts ?? []) : [...mine.filter((post) => !initialPosts.some((p) => p.id === post.id)), ...initialPosts];
  const visible = tab === "Top" ? [...source].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : source;
  // People posting lately whom you don't follow yet, for the empty Following tab.
  const suggested = [...new Map(initialPosts.map((p) => [p.author.handle, p.author])).values()].filter((p) => p.handle && p.handle !== me && !following.includes(p.handle)).slice(0, 3);

  return (
    <div className="flex flex-col gap-4">
      <MainAppBar title="Feed" />
      <SegmentedControl className="market-tabs border-b border-line" label="Feed" options={TABS} value={tab} onChange={setTab} />
      <section aria-label="Posts" className="-mt-3 flex flex-col">
        {visible.map((post) => (
          <FeedRow key={post.id} post={post} action={<CopyButton plain subject={post.subject} authorHandle={post.author.handle} />} />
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
