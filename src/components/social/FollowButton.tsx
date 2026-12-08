"use client";

import { Button } from "@/components/ui/Button";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { Person } from "@/types/person";
import { useFollowToggle } from "./useFollowToggle";

type FollowButtonProps = { person: Person; size?: "sm" | "md"; className?: string };

// Follow or unfollow someone: lime Follow when you don't, quiet Following when you do. Hidden on yourself.
export function FollowButton({ person, size = "sm", className }: FollowButtonProps) {
  const me = useCurrentUser();
  const { following, flip } = useFollowToggle(person);
  if (person.handle === me.handle) return null;
  return (
    <Button
      size={size}
      variant={following ? "tertiary" : "primary"}
      className={className}
      onClick={flip}
    >
      {following ? "Following" : "Follow"}
    </Button>
  );
}
