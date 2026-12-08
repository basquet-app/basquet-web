"use client";

import { useToast } from "@/components/toasts/useToast";
import { useFollowing } from "@/hooks/useFollowing";
import type { Person } from "@/types/person";

// Follow or unfollow someone with a toast saying what happened.
export function useFollowToggle(person: Person) {
  const { items, toggle } = useFollowing();
  const toast = useToast();
  const following = items.includes(person.handle);
  const first = person.name.split(" ")[0];
  const flip = () => {
    const now = toggle(person.handle);
    if (now === null) return;
    toast({ kind: "ok", title: now ? `Following ${first}` : `Unfollowed ${first}`, description: now ? "Their trades will show in your Feed." : undefined });
  };
  return { following, flip };
}
