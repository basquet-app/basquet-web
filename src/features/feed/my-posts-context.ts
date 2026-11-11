import { createContext, useContext } from "react";
import type { Post } from "@/types/social";

export type TradePost = {
  basketId: string;
  /** Bought and Sold posts must point at the order they came from. */
  orderId: string;
  action: "Bought" | "Sold";
  /** Optional note; an empty string shares just the trade. */
  body: string;
};

type MyPostsValue = {
  posts: Post[];
  share: (trade: TradePost) => void;
};

export const MyPostsContext = createContext<MyPostsValue>({ posts: [], share: () => {} });

export function useMyPosts() {
  return useContext(MyPostsContext);
}
