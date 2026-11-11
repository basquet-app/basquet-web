"use client";

import { useEffect, useRef, useState } from "react";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { ThesisPost } from "@/components/social/ThesisPost";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { FOLLOWING_CHANGE, useFollowing } from "@/hooks/useFollowing";
import { totalReactions } from "@/lib/reactions";
import type { Person } from "@/types/person";
import type { Post } from "@/types/social";
import { FollowingStrip } from "./FollowingStrip";
import { useMyPosts } from "./my-posts-context";

type FeedTimelineProps = {
  initialPosts: Post[];
  /** Everyone the app knows, for the faces of the people you follow. */
  people: Person[];
};

const TABS = ["Following", "Everyone", "Top"];

// Posts come from buys and sells (with an optional note), so the feed itself has no composer.
export function FeedTimeline({ initialPosts, people }: FeedTimelineProps) {
  const [tab, setTab] = useState(TABS[0]);
  const [person, setPerson] = useState<string | null>(null);
  // Who Following lists is fixed when you arrive or switch tabs, so unfollowing from a post doesn't pull posts out from under you.
  const [listed, setListed] = useState<string[] | null>(null);
  const me = useCurrentUser().handle;
  const { items: following } = useFollowing();
  const { posts: mine } = useMyPosts();
  const lastFollowing = useRef(following);
  useEffect(() => {
    lastFollowing.current = following;
  });
  // The first follow or unfollow here freezes the list as it was just before it.
  useEffect(() => {
    const freeze = () => setListed((l) => l ?? lastFollowing.current);
    window.addEventListener(FOLLOWING_CHANGE, freeze);
    return () => window.removeEventListener(FOLLOWING_CHANGE, freeze);
  }, []);
  // Following is you plus the people you follow; a face in the strip narrows any tab to that one person.
  const posts = [...mine, ...initialPosts].filter((p) => {
    if (person) return p.author.handle === person;
    return tab !== TABS[0] || p.author.handle === me || (listed ?? following).includes(p.author.handle);
  });
  const visible = tab === "Top" ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;
  const faces = following.flatMap((h) => people.filter((p) => p.handle === h));

  return (
    <div className="flex flex-col gap-4">
      <MainAppBar title="Feed" />
      <FollowingStrip people={faces} selected={person} onSelect={setPerson} />
      <SegmentedControl
        label="Feed"
        options={TABS}
        value={tab}
        onChange={(next) => {
          setTab(next);
          setListed(following);
        }}
      />
      <section aria-label="Posts" className="-mt-1 flex flex-col">
        {visible.map((post) => (
          <ThesisPost key={post.id} post={post} />
        ))}
        {visible.length ? null : <p className="py-10 text-center text-ink-2">No posts here yet. Follow people from Everyone.</p>}
      </section>
    </div>
  );
}
