"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { basketPreview } from "@/lib/post-preview";
import { sharePost } from "@/services/client/posts";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import type { Post } from "@/types/social";
import { MyPostsContext, type TradePost } from "./my-posts-context";

type MyPostsProviderProps = {
  me: Person;
  baskets: Basket[];
  children: ReactNode;
};

// Trades you share this session show at once on Feed and the basket page, while the post saves to the backend.
export function MyPostsProvider({ me, baskets, children }: MyPostsProviderProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const share = useCallback(
    async (trade: TradePost) => {
      const basket = baskets.find((b) => b.id === trade.basketId);
      const id = `mine-${trade.orderId}`;
      const post: Post = {
        id,
        author: me,
        time: "now",
        action: trade.action,
        subject: { type: "basket", id: trade.basketId, name: basket?.name ?? "" },
        preview: basket ? basketPreview(basket) : undefined,
        body: trade.body,
        reactions: [],
      };
      setPosts((list) => [post, ...list]);
      try {
        const saved = (await sharePost(trade)).post;
        setPosts((list) => list.map((p) => p.id === id ? { ...p, id: saved.id } : p));
        return saved.id;
      } catch (error) {
        setPosts((list) => list.filter((p) => p.id !== id));
        throw error;
      }
    },
    [me, baskets],
  );
  const value = useMemo(() => ({ posts, share }), [posts, share]);
  return <MyPostsContext.Provider value={value}>{children}</MyPostsContext.Provider>;
}
