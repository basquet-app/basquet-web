import { Medal } from "./Medal";
import { isPodiumRank } from "./podium-tiers";

type RankBadgeProps = {
  rank: number;
};

// Top three get a medal in place of the number.
export function RankBadge({ rank }: RankBadgeProps) {
  if (isPodiumRank(rank)) return <Medal rank={rank} />;
  return (
    <span aria-label={`Rank ${rank}`} className="w-7 flex-none text-center text-control font-semibold text-ink-2 tabular-nums">
      {rank}
    </span>
  );
}
