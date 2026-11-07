import { Medal } from "./Medal";
import { isPodiumRank } from "./podium-tiers";

type RankBadgeProps = {
  rank: number;
  size?: "md" | "sm";
  /** Plain number even for the top three, for compact side-rail lists. */
  plain?: boolean;
};

// Number slots match the wreath box, with the number level with the wreath's number.
const SLOTS = { md: "size-8 pt-1.5", sm: "size-7 pt-1" };

// Top three get a laurel wreath in place of the plain number. Plain numbers sit in a
// wreath-sized slot, level with the wreath's number, so ranks and anything under them line up.
export function RankBadge({ rank, size = "md", plain = false }: RankBadgeProps) {
  if (!plain && isPodiumRank(rank)) return <Medal rank={rank} size={size} />;
  return (
    <span aria-label={`Rank ${rank}`} className={`flex ${SLOTS[size]} flex-none justify-center text-control leading-5 font-semibold text-ink-2 tabular-nums`}>
      {rank}
    </span>
  );
}
