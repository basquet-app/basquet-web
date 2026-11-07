import Link from "next/link";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { formatPct } from "@/lib/format";
import type { Leader } from "@/types/social";
import { RankBadge } from "@/components/social/RankBadge";
import { RankMove } from "./RankMove";

type GlobalRankingRowProps = {
  leader: Leader;
  you?: boolean;
};

export function GlobalRankingRow({ leader, you }: GlobalRankingRowProps) {
  return (
    <li className={cn("flex items-center gap-3 rounded-md px-3 py-3", you && "bg-you sticky bottom-24 z-10 shadow-xl lg:bottom-4")}>
      <RankBadge rank={leader.rank} />
      <Avatar name={leader.name} size="md" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate font-semibold">{leader.name}</span>
          {you ? <Tag tone="accent">You</Tag> : null}
        </span>
        <Link href={leader.basketId ? `/baskets/${leader.basketId}` : "/baskets"} className="mt-0.5 flex min-w-0 items-center gap-1.5 text-small text-ink-2 transition-colors hover:text-ink">
          {leader.items ? <Spheres items={leader.items} size={20} /> : null}
          <span className="truncate">{leader.basketName}</span>
        </Link>
      </span>
      <span className="flex flex-none flex-col items-end">
        <span className="text-control font-semibold text-up tabular-nums">{formatPct(leader.returnPct)}</span>
        <RankMove change={leader.rankChange} />
      </span>
    </li>
  );
}
