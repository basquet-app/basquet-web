import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import type { Person } from "@/types/person";

const SHOWN = 3;

// Stacked faces and "Leo and 2 friends hold this" as a soft pill; nothing when no friend holds the basket.
export function FriendsHolding({ friends, className }: { friends: Person[]; className?: string }) {
  if (!friends.length) return null;
  const first = friends[0]?.name.split(" ")[0];
  const others = friends.length - 1;
  const label = others ? `${first} and ${others} ${others === 1 ? "friend" : "friends"} hold this` : `${first} holds this`;
  return (
    <span className={cn("inline-flex h-8 items-center gap-2 self-start rounded-full bg-glass-2 pr-3 pl-1 text-small text-ink-2", className)}>
      <span className="flex">
        {friends.slice(0, SHOWN).map((f, i) => (
          <Avatar key={f.handle} name={f.name} src={f.avatar} size="sm" className={cn("ring-2 ring-surface-2", i > 0 && "-ml-2")} />
        ))}
      </span>
      {label}
    </span>
  );
}
