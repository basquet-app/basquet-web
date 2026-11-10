import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import type { Person } from "@/types/person";

const SHOWN = 3;

// Stacked faces and "Leo and 2 friends hold this"; nothing when no friend holds the basket.
export function FriendsHolding({ friends, className }: { friends: Person[]; className?: string }) {
  if (!friends.length) return null;
  const first = friends[0]?.name.split(" ")[0];
  const others = friends.length - 1;
  const label = others ? `${first} and ${others} ${others === 1 ? "friend" : "friends"} hold this` : `${first} holds this`;
  return (
    <span className={cn("flex items-center gap-2 text-small text-ink-2", className)}>
      <span className="flex">
        {friends.slice(0, SHOWN).map((f, i) => (
          <Avatar key={f.handle} name={f.name} size="sm" className={cn("ring-2 ring-canvas", i > 0 && "-ml-2")} />
        ))}
      </span>
      {label}
    </span>
  );
}
