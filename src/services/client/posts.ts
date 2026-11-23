import { api } from "@/api/browser";
import { toPost } from "@/api/social-mappers";
import type { PageDto, PostDto } from "@/api/types";
import type { Post } from "@/types/social";

const post = (id: string) => `/posts/${encodeURIComponent(id)}`;

// Share a filled trade to the feed with an optional note; Bought and Sold posts point at their order. The trade was already
// posted when it filled, so this fills in that same post and returns it.
export function sharePost({ basketId, orderId, action, body }: { basketId: string; orderId: string; action: "Bought" | "Sold"; body: string }) {
  return api<{ post: { id: string } }>("/posts", { method: "POST", body: { action, subject: { type: "basket", id: basketId }, body, orderId } });
}

export function setReaction(postId: string, emoji: string, on: boolean) {
  return api(`${post(postId)}/reactions/${encodeURIComponent(emoji)}`, { method: on ? "PUT" : "DELETE" });
}


// Posts by the people you follow, picked by the server (never your own posts; those are on your profile).
export async function listFollowingFeed(): Promise<Post[]> {
  return (await api<PageDto<PostDto>>("/feed?scope=following")).posts.map(toPost);
}
