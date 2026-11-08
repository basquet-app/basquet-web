"use client";

import { EmptyState } from "@/components/data-display/EmptyState";
import { ThesisPost } from "@/components/social/ThesisPost";
import { useMyPosts } from "@/features/feed/my-posts-context";
import type { Post } from "@/types/social";

type BasketFeedProps = {
  basketId: string;
  basketName: string;
  initialPosts: Post[];
};

// Posts about this basket, including any trade you just shared; the Feed tab on the basket page.
export function BasketFeed({ basketId, basketName, initialPosts }: BasketFeedProps) {
  const { posts: mine } = useMyPosts();
  const posts = [...mine.filter((p) => p.subject.id === basketId), ...initialPosts];
  return (
    <div className="flex flex-col">
      {posts.length ? (
        <div className="flex flex-col">
          {posts.map((post) => (
            <ThesisPost key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="py-12">
          <EmptyState kind="info" icon="users" title="No posts yet" description={`When people buy or sell ${basketName}, their trades and notes show up here. Yours could be first.`} />
        </div>
      )}
    </div>
  );
}
