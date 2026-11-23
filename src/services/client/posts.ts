import { api } from "@/api/browser";

const post = (id: string) => `/posts/${encodeURIComponent(id)}`;

// Share a filled trade to the feed with an optional note; Bought and Sold posts point at their order. The trade was already
// posted when it filled, so this fills in that same post and returns it.
export function sharePost({ basketId, orderId, action, body }: { basketId: string; orderId: string; action: "Bought" | "Sold"; body: string }) {
  return api<{ post: { id: string } }>("/posts", { method: "POST", body: { action, subject: { type: "basket", id: basketId }, body, orderId } });
}

export function setReaction(postId: string, emoji: string, on: boolean) {
  return api(`${post(postId)}/reactions/${encodeURIComponent(emoji)}`, { method: on ? "PUT" : "DELETE" });
}

