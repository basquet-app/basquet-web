import { PODIUM_TIERS, type PodiumRank } from "./podium-tiers";

type MedalProps = {
  rank: PodiumRank;
  /** "sm" for compact rows where a rank change sits underneath. */
  size?: "md" | "sm";
};

const SIZES = { md: "size-8", sm: "size-7" };

const LEAF = "M0 -3.4C1.7 -1.7 1.7 1.7 0 3.4C-1.7 1.7 -1.7 -1.7 0 -3.4Z";
// Leaves up the left side of the wreath as [x, y, angle]; the right side mirrors them.
const LEAVES: [number, number, number][] = [
  [11.5, 25.5, -62],
  [8, 22, -38],
  [6.2, 17.4, -14],
  [6.6, 12.4, 12],
  [8.8, 7.8, 36],
];

// A laurel wreath in the tier's metal with the rank in the middle; no background.
export function Medal({ rank, size = "md" }: MedalProps) {
  const t = PODIUM_TIERS[rank];
  return (
    <svg role="img" aria-label={t.label} viewBox="0 0 32 32" className={`${SIZES[size]} flex-none`}>
      <path d="M15 27.5C8.5 26 4.5 19 7.5 7M17 27.5C23.5 26 27.5 19 24.5 7" fill="none" stroke={t.dark} strokeWidth="1" strokeLinecap="round" />
      {LEAVES.map(([x, y, a]) => (
        <path key={`l${y}`} d={LEAF} transform={`translate(${x} ${y}) rotate(${a})`} fill={t.mid} />
      ))}
      {LEAVES.map(([x, y, a]) => (
        <path key={`r${y}`} d={LEAF} transform={`translate(${32 - x} ${y}) rotate(${-a})`} fill={t.mid} />
      ))}
      <text x="16" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill={t.light}>
        {rank}
      </text>
    </svg>
  );
}
