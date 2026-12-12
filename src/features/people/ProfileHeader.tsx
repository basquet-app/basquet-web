import Link from "next/link";
import { FollowButton } from "@/components/social/FollowButton";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";
import type { Leader } from "@/types/social";
import { ProfileOptions } from "./ProfileOptions";
import { XHandleLink } from "./XHandleLink";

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

export function ProfileHeader({ person, xHandle, rank, followers, following, created, held, mine, blocked }: ProfileHeaderProps) {
  const stats = [
    { label: followers === 1 ? "Follower" : "Followers", value: followers },
    { label: "Following", value: following },
    { label: "Created", value: created },
    { label: "Holding", value: held },
  ];
  return (
    <section className="profile-cover flex flex-col gap-5 rounded-lg p-4 sm:gap-6 sm:p-6">
      <div className="flex items-center gap-3 sm:gap-4">
        <Avatar name={person.name} src={person.avatar} size="2xl" className="size-14 ring-2 ring-canvas sm:size-18" />
        <div className="min-w-0 flex-1">
          <h1 className="text-title wrap-anywhere sm:text-heading">{person.name}</h1>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-control text-ink-2">
            <p className="wrap-anywhere">{atHandle(person.handle)}</p>
            {xHandle ? <XHandleLink handle={xHandle} /> : null}
          </div>
        </div>
        <FollowButton person={person} size="sm" className="min-w-24 max-sm:hidden" />
        <ProfileOptions person={person} mine={mine} blocked={blocked} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <dl className="flex flex-1 flex-wrap justify-between gap-x-2 gap-y-3 sm:flex-none sm:gap-x-8">
          {stats.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-0.5">
              <dd className="text-section tabular-nums">{count(value)}</dd>
              <dt className="text-caption text-ink-2 sm:text-small">{label}</dt>
            </div>
          ))}
        </dl>
        {rank ? (
          <div className="flex min-w-0 items-center gap-2 max-sm:w-full max-sm:flex-wrap max-sm:border-t max-sm:border-line max-sm:pt-3 sm:flex-col sm:items-end sm:gap-0.5">
            <span className="text-caption text-ink-2">Top basket</span>
            <div className="flex min-w-0 items-center gap-2 text-control font-semibold">
              {rank.basketId ? (
                <Link className="wrap-anywhere hover:underline focus-ring" href={`/baskets/${rank.basketId}`}>{rank.basketName}</Link>
              ) : <span className="wrap-anywhere">{rank.basketName}</span>}
              <Delta value={rank.returnPct} size="sm" />
            </div>
          </div>
        ) : null}
      </div>
      <FollowButton person={person} size="sm" className="w-full sm:hidden" />
    </section>
  );
}
