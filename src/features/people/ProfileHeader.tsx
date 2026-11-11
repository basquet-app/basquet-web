import { FollowButton } from "@/components/social/FollowButton";
import { SafetyMenu } from "@/components/social/SafetyMenu";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { formatPct } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";
import type { Leader } from "@/types/social";

type Stat = { label: string; value: string; up?: boolean };
type ProfileHeaderProps = { person: Person; rank?: Leader; followers: number; created: number; held: number };

const count = (n: number) => n.toLocaleString("en-US");

// Open hero like the basket page: photo, big name with rank beside it, then the numbers that matter.
export function ProfileHeader({ person, rank, followers, created, held }: ProfileHeaderProps) {
  const stats: Stat[] = [
    ...(rank ? [{ label: "Return", value: formatPct(rank.returnPct), up: true }] : []),
    { label: "Followers", value: count(followers) },
    { label: "Created", value: count(created) },
    { label: "Holding", value: count(held) },
  ];
  return (
    <section className="flex flex-col gap-6 border-b border-glass-3 pb-10">
      <div className="flex items-center gap-4 sm:gap-5">
        <Avatar name={person.name} src={person.avatar} size="2xl" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="text-page sm:text-page-lg">{person.name}</h1>
            {rank ? <Tag tone="up" icon="trophy">{`#${rank.rank} on the leaderboard`}</Tag> : null}
          </div>
          <p className="text-lead text-ink-2">{atHandle(person.handle)}</p>
        </div>
        <FollowButton person={person} size="md" className="min-w-32 max-sm:hidden" />
        <SafetyMenu handle={person.handle} className="-mr-2" />
      </div>
      <dl className="flex flex-wrap gap-x-10 gap-y-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col">
            <dd className={cn("text-title font-semibold tabular-nums", s.up && "text-up")}>{s.value}</dd>
            <dt className="order-first text-small text-ink-2">{s.label}</dt>
          </div>
        ))}
      </dl>
      <FollowButton person={person} size="md" className="w-full sm:hidden" />
    </section>
  );
}
