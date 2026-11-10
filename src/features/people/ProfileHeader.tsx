import { FollowButton } from "@/components/social/FollowButton";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { formatPct } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";
import type { Leader } from "@/types/social";

type ProfileHeaderProps = { person: Person; rank?: Leader; stats: { label: string; value: number }[] };

// Who they are: photo, name, rank and return, counts, and Follow (hidden on yourself).
export function ProfileHeader({ person, rank, stats }: ProfileHeaderProps) {
  return (
    <section className="glass glass-rim flex flex-col gap-5 rounded-lg p-5 sm:p-6">
      <div className="flex items-center gap-4">
        <Avatar name={person.name} size="xl" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div>
            <h1 className="truncate text-heading">{person.name}</h1>
            <p className="text-control text-ink-2">{atHandle(person.handle)}</p>
          </div>
          {rank ? (
            <div className="flex gap-2">
              <Tag tone="up" icon="trophy">{`#${rank.rank}`}</Tag>
              <Tag tone="up">{formatPct(rank.returnPct)}</Tag>
            </div>
          ) : null}
        </div>
        <FollowButton person={person} size="md" className="max-sm:hidden" />
      </div>
      <dl className="grid grid-cols-3 divide-x divide-line rounded-md bg-glass-2 py-3">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center">
            <dd className="text-lead font-semibold tabular-nums">{s.value.toLocaleString("en-US")}</dd>
            <dt className="order-last text-caption text-ink-2">{s.label}</dt>
          </div>
        ))}
      </dl>
      <FollowButton person={person} size="md" className="w-full sm:hidden" />
    </section>
  );
}
