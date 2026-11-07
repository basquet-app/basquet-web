import { PODIUM_TIERS, type PodiumRank } from "./podium-tiers";

type MedalProps = {
  rank: PodiumRank;
  /** "sm" for compact rows where a rank change sits underneath. */
  size?: "md" | "sm";
};

const SIZES = { md: "h-8.5 w-7", sm: "h-7 w-5.75" };

// Ribbon plus a metallic disc with the rank stamped on it.
export function Medal({ rank, size = "md" }: MedalProps) {
  const t = PODIUM_TIERS[rank];
  const id = `medal-${t.key}`;
  return (
    <svg role="img" aria-label={t.label} viewBox="0 0 28 34" className={`${SIZES[size]} flex-none overflow-visible`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.light} />
          <stop offset="0.5" stopColor={t.mid} />
          <stop offset="1" stopColor={t.dark} />
        </linearGradient>
      </defs>
      <path d="M6 0h6.5l4 13h-6.5z" className="fill-lime" />
      <path d="M22 0h-6.5l-4 13h6.5z" className="fill-lime opacity-70" />
      <circle cx="14" cy="22.5" r="10" fill={`url(#${id})`} />
      <circle cx="14" cy="22.5" r="7.25" fill="none" stroke={t.light} strokeOpacity="0.6" strokeWidth="1" />
      <text x="14" y="26" textAnchor="middle" fontSize="10" fontWeight="800" fill={t.ink}>
        {rank}
      </text>
    </svg>
  );
}
