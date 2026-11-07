"use client";

import { SectionHead } from "@/components/data-display/SectionHead";
import { ThesisPost } from "@/components/social/ThesisPost";
import { useMyPosts } from "@/features/feed/my-posts-context";
import type { Post } from "@/types/social";

type BasketFeedProps = {
  basketId: string;
  initialPosts: Post[];
};

// Posts about this basket, including any trade you just shared, under the holdings.
export function BasketFeed({ basketId, initialPosts }: BasketFeedProps) {
  const { posts: mine } = useMyPosts();
  const posts = [...mine.filter((p) => p.subject.id === basketId), ...initialPosts];
  return (
    <section className="flex flex-col gap-1">
      <SectionHead title="Feed" />
      {posts.length ? (
        <div className="flex flex-col">
          {posts.map((post) => (
            <ThesisPost key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="py-6 text-ink-2">No posts yet. Buy and add a note to be the first.</p>
      )}
    </section>
  );
}
