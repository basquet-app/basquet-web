import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { formatPct } from "@/lib/format";
import type { Leader } from "@/types/social";
import { PersonLink } from "@/components/social/PersonLink";
import { RankBadge } from "@/components/social/RankBadge";
import { RankMove } from "./RankMove";

type GlobalRankingRowProps = {
  leader: Leader;
  you?: boolean;
};

export function GlobalRankingRow({ leader, you }: GlobalRankingRowProps) {
  return (
    // Your row is a sticky wrapper around a glass card (glass sets position, so it can't be the sticky element itself).
    <li className={cn(you && "sticky bottom-above-tab-bar z-10 lg:bottom-4")}>
      <div
        className={cn(
          "flex items-center gap-3 rounded-md px-3 py-3",
          you && "glass-strong glass-rim shadow-xl",
        )}
      >
        {/* Small medal so medal plus rank change is about the avatar's height. */}
        <span className="flex w-7 flex-none flex-col items-center gap-0.5">
          <RankBadge rank={leader.rank} size="sm" />
          <RankMove change={leader.rankChange} />
        </span>
        <PersonLink handle={leader.handle}>
          <Avatar name={leader.name} size="md" />
        </PersonLink>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <PersonLink handle={leader.handle} className="truncate font-semibold">
              {leader.name}
            </PersonLink>
            {you ? <Tag tone="accent">You</Tag> : null}
          </span>
          <Link
            href={leader.basketId ? `/baskets/${leader.basketId}` : "/baskets"}
            className="mt-0.5 flex min-w-0 items-center gap-1.5 text-small text-ink-2 transition-colors hover:text-ink"
          >
            {leader.items ? <Spheres items={leader.items} size={20} /> : null}
            <span className="truncate">{leader.basketName}</span>
          </Link>
        </span>
        <span className={cn("flex-none text-control font-semibold tabular-nums", leader.returnPct < 0 ? "text-down" : "text-up")}>
          {formatPct(leader.returnPct)}
        </span>
      </div>
    </li>
  );
}
