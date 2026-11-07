import { PODIUM_TIERS, type PodiumRank } from "./podium-tiers";

type MedalProps = {
  rank: PodiumRank;
  /** "sm" for compact rows where a rank change sits underneath. */
  size?: "md" | "sm";
};

const SIZES = { md: "size-8", sm: "size-7" };

const LEAF = "M0 -2.7C1.2 -1.35 1.2 1.35 0 2.7C-1.2 1.35 -1.2 -1.35 0 -2.7Z";
// Points up the left stem as [x, y, lean in degrees]; each gets a leaf either side, fanned out like a feather.
const STEM: [number, number, number][] = [
  [11.6, 25.6, -52],
  [7.8, 21.2, -26],
  [6.8, 16, -2],
  [7.3, 11, 20],
];
const FAN = 40;
const OFFSET = 1.6;

type Leaf = { x: number; y: number; a: number };

function sideLeaves(): Leaf[] {
  const leaves = STEM.flatMap(([x, y, lean]) => {
    const rad = (lean * Math.PI) / 180;
    // Unit vector pointing outward (left) from the stem at this point.
    const nx = -Math.cos(rad);
    const ny = -Math.sin(rad);
    return [
      { x: x + nx * OFFSET, y: y + ny * OFFSET, a: lean - FAN },
      { x: x - nx * OFFSET * 0.55, y: y - ny * OFFSET * 0.55, a: lean + FAN },
    ];
  });
  return [...leaves, { x: 8.6, y: 7.4, a: 30 }];
}

const LEFT = sideLeaves();

// Two laurel branches in the tier's metal, open at the top, with the rank between them; no background.
export function Medal({ rank, size = "md" }: MedalProps) {
  const t = PODIUM_TIERS[rank];
  return (
    <svg role="img" aria-label={t.label} viewBox="0 0 32 32" className={`${SIZES[size]} flex-none`}>
      <path d="M14.4 27.5C8.6 26 5.8 20 7.8 9M17.6 27.5C23.4 26 26.2 20 24.2 9" fill="none" stroke={t.dark} strokeWidth="0.7" strokeLinecap="round" />
      {LEFT.map((l) => (
        <path key={`l${l.x}${l.y}`} d={LEAF} transform={`translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) rotate(${l.a})`} fill={t.mid} />
      ))}
      {LEFT.map((l) => (
        <path key={`r${l.x}${l.y}`} d={LEAF} transform={`translate(${(32 - l.x).toFixed(2)} ${l.y.toFixed(2)}) rotate(${-l.a})`} fill={t.mid} />
      ))}
      <text x="16" y="19.4" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={t.light}>
        {rank}
      </text>
    </svg>
  );
}
