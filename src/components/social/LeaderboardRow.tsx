import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { atHandle } from "@/lib/identity";
import type { Leader } from "@/types/social";
import { PersonLink } from "./PersonLink";
import { RankBadge } from "./RankBadge";

type LeaderboardRowProps = Leader & {
  period?: string;
  you?: boolean;
};

export function LeaderboardRow({ rank, name, handle, basketName, returnPct, period, you }: LeaderboardRowProps) {
  return (
    <div className={cn("flex items-center gap-3 rounded-md px-4 py-2 transition-colors hover:bg-glass", you && "glass glass-rim")}>
      <RankBadge rank={rank} />
      <PersonLink handle={handle}>
        <Avatar name={name} size="md" />
      </PersonLink>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 overflow-hidden text-control font-semibold whitespace-nowrap">
          <PersonLink handle={handle} className="min-w-0 truncate">
            {atHandle(handle)}
          </PersonLink>
          {you ? <Tag tone="accent">You</Tag> : null}
        </div>
        <div className="truncate text-small text-ink-2">{basketName}</div>
      </div>
      <span className="flex flex-none flex-col items-end">
        <Delta value={returnPct} size="sm" />
        {period ? <span className="text-small text-ink-2">{period}</span> : null}
      </span>
    </div>
  );
}
