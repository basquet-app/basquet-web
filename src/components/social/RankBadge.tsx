import { Medal } from "./Medal";
import { isPodiumRank } from "./podium-tiers";

type RankBadgeProps = {
  rank: number;
  size?: "md" | "sm";
};

// Number slots match the medal box, with the number level with the medal's disc.
const SLOTS = { md: "h-8.5 w-7 pt-3", sm: "h-7 w-5.75 pt-2" };

// Top three get a medal in place of the number. Plain numbers sit in a medal-sized slot,
// level with the number on the medal, so ranks and anything under them line up.
export function RankBadge({ rank, size = "md" }: RankBadgeProps) {
  if (isPodiumRank(rank)) return <Medal rank={rank} size={size} />;
  return (
    <span aria-label={`Rank ${rank}`} className={`flex ${SLOTS[size]} flex-none justify-center text-control leading-5 font-semibold text-ink-2 tabular-nums`}>
      {rank}
    </span>
  );
}
