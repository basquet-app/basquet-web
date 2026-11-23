import { FollowButton } from "@/components/social/FollowButton";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { formatPct } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";
import type { Leader } from "@/types/social";
import { ProfileOptions } from "./ProfileOptions";
import { XHandleLink } from "./XHandleLink";

type Stat = { label: string; value: string; up?: boolean };
type ProfileHeaderProps = {
  person: Person;
  xHandle?: string | null;
  rank?: Leader;
  followers: number;
  following: number;
  created: number;
  held: number;
  mine: boolean;
  blocked: boolean;
};

const count = (n: number) => n.toLocaleString("en-US");

// Photo, name, handle and their X account at a calm size, ⋯ for share, report and block, then the numbers in one line, like a profile on X.
export function ProfileHeader({ person, xHandle, rank, followers, following, created, held, mine, blocked }: ProfileHeaderProps) {
  const stats: Stat[] = [
    ...(rank ? [{ label: "Return", value: formatPct(rank.returnPct), up: true }] : []),
    { label: followers === 1 ? "Follower" : "Followers", value: count(followers) },
    { label: "Following", value: count(following) },
    { label: "Created", value: count(created) },
    { label: "Holding", value: count(held) },
  ];
  return (
    <section className="flex flex-col gap-5 border-b border-line pb-8">
      <div className="flex items-center gap-4">
        <Avatar name={person.name} src={person.avatar} size="xl" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-heading">{person.name}</h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="truncate text-ink-2">{atHandle(person.handle)}</p>
            {xHandle ? <XHandleLink handle={xHandle} /> : null}
          </div>
        </div>
        <FollowButton person={person} size="md" className="min-w-32 max-sm:hidden" />
        <ProfileOptions person={person} mine={mine} blocked={blocked} className="-mr-2" />
      </div>
      <dl className="flex flex-wrap gap-x-6 gap-y-2">
        {stats.map((s) => (
          <div key={s.label} className="flex items-baseline gap-1.5">
            <dd className={cn("font-semibold tabular-nums", s.up && "text-up")}>{s.value}</dd>
            <dt className="text-ink-2">{s.label}</dt>
          </div>
        ))}
      </dl>
      <FollowButton person={person} size="md" className="w-full sm:hidden" />
    </section>
  );
}
