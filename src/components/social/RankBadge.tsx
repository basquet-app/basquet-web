import { Medal } from "./Medal";
import { isPodiumRank } from "./podium-tiers";

type RankBadgeProps = {
  rank: number;
};

// Top three get a medal in place of the number. Plain numbers sit in a medal-sized slot,
// level with the number on the medal, so ranks and anything under them line up.
export function RankBadge({ rank }: RankBadgeProps) {
  if (isPodiumRank(rank)) return <Medal rank={rank} />;
  return (
    <span aria-label={`Rank ${rank}`} className="flex h-8.5 w-7 flex-none justify-center pt-3 text-control leading-5 font-semibold text-ink-2 tabular-nums">
      {rank}
    </span>
  );
}
