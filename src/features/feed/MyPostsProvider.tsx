"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { basketPreview } from "@/lib/post-preview";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import type { Post } from "@/types/social";
import { MyPostsContext, type TradePost } from "./my-posts-context";

type MyPostsProviderProps = {
  me: Person;
  baskets: Basket[];
  children: ReactNode;
};

// Your trades this session, shared to Feed and the basket page as posts (newest first).
export function MyPostsProvider({ me, baskets, children }: MyPostsProviderProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const share = useCallback(
    ({ basketId, action, body }: TradePost) => {
      const basket = baskets.find((b) => b.id === basketId);
      if (!basket) return;
      const post: Post = {
        id: `mine-${Date.now()}`,
        author: me,
        time: "now",
        action,
        subject: { type: "basket", id: basket.id, name: basket.name },
        preview: basketPreview(basket),
        body,
        reactions: [],
      };
      setPosts((list) => [post, ...list]);
    },
    [me, baskets],
  );
  const value = useMemo(() => ({ posts, share }), [posts, share]);
  return <MyPostsContext.Provider value={value}>{children}</MyPostsContext.Provider>;
}
