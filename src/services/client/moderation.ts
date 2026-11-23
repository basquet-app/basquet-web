import { api } from "@/api/browser";

const person = (handle: string) => `/users/${encodeURIComponent(handle)}`;

// Flags a post for review; reporting the same post twice is harmless.
export function reportPost(postId: string) {
  return api(`/posts/${encodeURIComponent(postId)}/report`, { method: "POST", body: {} });
}

// Flags someone's profile (name, photo or behaviour) for review; reporting twice is harmless.
export function reportPerson(handle: string) {
  return api(`${person(handle)}/report`, { method: "POST", body: {} });
}

// Blocking hides each other's posts and unfollows both ways; unblocking only lifts the block.
export function setBlocked(handle: string, blocked: boolean) {
  return api(`${person(handle)}/block`, { method: blocked ? "PUT" : "DELETE" });
}
