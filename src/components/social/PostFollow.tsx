"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useFollowing } from "@/hooks/useFollowing";
import type { Person } from "@/types/person";
import { FollowButton } from "./FollowButton";

// Follow on a post only for people you don't follow yet; unfollowing lives on their profile.
export function PostFollow({ author }: { author: Person }) {
  const me = useCurrentUser();
  const { items } = useFollowing();
  if (author.handle === me.handle || items.includes(author.handle)) return null;
  return <FollowButton person={author} />;
}
