import { api } from "@/api/browser";

const post = (id: string) => `/posts/${encodeURIComponent(id)}`;

// Share a filled trade to the feed with an optional note; Bought and Sold posts point at their order.
export function sharePost({ basketId, orderId, action, body }: { basketId: string; orderId: string; action: "Bought" | "Sold"; body: string }) {
  return api("/posts", { method: "POST", body: { action, subject: { type: "basket", id: basketId }, body, orderId } });
}

export function setReaction(postId: string, emoji: string, on: boolean) {
  return api(`${post(postId)}/reactions/${encodeURIComponent(emoji)}`, { method: on ? "PUT" : "DELETE" });
}

// Idempotent per person and post; Apple requires a way to report what people post.
export function reportPost(postId: string, reason?: string) {
  return api(`${post(postId)}/report`, { method: "POST", body: reason ? { reason } : {} });
}

// Idempotent per person: flags their profile (name, photo or behaviour) for review.
export function reportPerson(handle: string) {
  return api(`/users/${encodeURIComponent(handle)}/report`, { method: "POST", body: {} });
}

// Blocking also unfollows both ways and hides their posts from you.
export function blockPerson(handle: string, blocked = true) {
  return api(`/users/${encodeURIComponent(handle)}/block`, { method: blocked ? "PUT" : "DELETE" });
}
