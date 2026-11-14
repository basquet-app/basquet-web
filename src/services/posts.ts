import { cache } from "react";
import { isStatus } from "@/api/client";
import { serverApi } from "@/api/server";
import { toPost } from "@/api/social-mappers";
import type { PostDto } from "@/api/types";
import type { Post } from "@/types/social";

// How the basket moved since the buy (or from the first buy to the sell), as a percentage; null without enough history.
export type TradeReturn = { pct: number; from: string; to: string | null } | null;

// One post for its share page and card. Public; a post that's gone or hidden reads as missing.
export const getPostShare = cache(async (id: string): Promise<{ post: Post; trade: TradeReturn } | undefined> => {
  try {
    const { post, trade } = await serverApi<{ post: PostDto; trade: TradeReturn }>(`/posts/${encodeURIComponent(id)}`);
    return { post: toPost(post), trade };
  } catch (error) {
    if (isStatus(error, 400, 404)) return undefined;
    throw error;
  }
});
