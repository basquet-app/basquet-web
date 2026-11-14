import { FollowButton } from "@/components/social/FollowButton";
import { PersonLink } from "@/components/social/PersonLink";
import { Avatar } from "@/components/ui/Avatar";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";

// Following nobody yet: a few people already posting, each one tap to follow, instead of an empty tab.
export function FollowSuggestions({ people }: { people: Person[] }) {
  return (
    <div className="flex w-full max-w-100 flex-col gap-3 text-left">
      {people.map((p) => (
        <div key={p.handle} className="flex items-center gap-3">
          <PersonLink handle={p.handle} className="flex min-w-0 flex-1 items-center gap-3">
            <Avatar name={p.name} src={p.avatar} size="sm" />
            <span className="min-w-0">
              <span className="block truncate text-control font-semibold">{p.name}</span>
              <span className="block truncate text-small text-ink-2">{atHandle(p.handle)}</span>
            </span>
          </PersonLink>
          <FollowButton person={p} />
        </div>
      ))}
    </div>
  );
}
