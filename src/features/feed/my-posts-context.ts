import { createContext, useContext } from "react";
import type { Post } from "@/types/social";

export type TradePost = {
  basketId: string;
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
