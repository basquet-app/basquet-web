"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { Person } from "@/types/person";
import { FollowButton } from "./FollowButton";

// Follow or Following on every post but your own, so you can unfollow from the post too.
export function PostFollow({ author }: { author: Person }) {
  const me = useCurrentUser();
  if (author.handle === me.handle) return null;
  return <FollowButton person={author} />;
}
