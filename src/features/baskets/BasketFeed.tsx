"use client";

import { ThesisPost } from "@/components/social/ThesisPost";
import { useMyPosts } from "@/features/feed/my-posts-context";
import type { Person } from "@/types/person";
import type { Post } from "@/types/social";
import { BasketFeedEmpty } from "./BasketFeedEmpty";

type BasketFeedProps = {
  basketId: string;
  basketName: string;
  initialPosts: Post[];
  holders: Person[];
  holderCount: number;
};

// Posts about this basket, including any trade you just shared; the Feed tab on the basket page.
export function BasketFeed({ basketId, basketName, initialPosts, holders, holderCount }: BasketFeedProps) {
  const { posts: mine } = useMyPosts();
  const posts = [...mine.filter((p) => p.subject.id === basketId && !initialPosts.some((item) => item.id === p.id)), ...initialPosts];
  return (
    <div className="flex flex-col">
      {posts.length ? (
        <div className="flex flex-col">
          {posts.map((post) => (
            <ThesisPost key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <BasketFeedEmpty basketName={basketName} holders={holders} holderCount={holderCount} />
      )}
    </div>
  );
}
