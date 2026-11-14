"use client";

import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/toasts/useToast";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useFollowing } from "@/hooks/useFollowing";
import type { Person } from "@/types/person";

type FollowButtonProps = { person: Person; size?: "sm" | "md"; className?: string };

// Follow or unfollow someone: lime Follow when you don't, quiet Following when you do. Hidden on yourself.
export function FollowButton({ person, size = "sm", className }: FollowButtonProps) {
  const me = useCurrentUser();
  const { items, toggle } = useFollowing();
  const toast = useToast();
  if (person.handle === me.handle) return null;
  const following = items.includes(person.handle);
  const first = person.name.split(" ")[0];
  return (
    <Button
      size={size}
      variant={following ? "tertiary" : "primary"}
      className={className}
      onClick={() => {
        const now = toggle(person.handle);
        if (now === null) return;
        toast({ kind: "ok", title: now ? `Following ${first}` : `Unfollowed ${first}`, description: now ? "Their trades will show in your Feed." : undefined });
      }}
    >
      {following ? "Following" : "Follow"}
    </Button>
  );
}
