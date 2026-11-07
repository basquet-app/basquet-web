"use client";

import { useState } from "react";
import { AppBar } from "@/components/navigation/AppBar";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { ThesisPost } from "@/components/social/ThesisPost";
import { totalReactions } from "@/lib/reactions";
import type { Post } from "@/types/social";
import { useMyPosts } from "./my-posts-context";

type FeedTimelineProps = {
  initialPosts: Post[];
};

const TABS = ["Following", "Everyone", "Top"];

// Posts come from buys and sells (with an optional note), so the feed itself has no composer.
export function FeedTimeline({ initialPosts }: FeedTimelineProps) {
  const [tab, setTab] = useState(TABS[0]);
  const { posts: mine } = useMyPosts();
  const posts = [...mine, ...initialPosts];
  const visible = tab === "Top" ? [...posts].sort((a, b) => totalReactions(b.reactions) - totalReactions(a.reactions)) : posts;

  return (
    <div className="flex flex-col gap-4">
      <AppBar left={<h1 className="text-page">Feed</h1>} />
      <SegmentedControl label="Feed" options={TABS} value={tab} onChange={setTab} />
      <section aria-label="Posts" className="-mt-1 flex flex-col">
        {visible.map((post) => (
          <ThesisPost key={post.id} post={post} />
        ))}
      </section>
    </div>
  );
}
