import { cn } from "@/lib/cn";

type GiftSparklesProps = {
  /** Pop in at the end of the opening; off for still artwork like the leaderboard trophy. */
  animated?: boolean;
  /** Nudges the left sparkle and dot right, for art that sits right of centre. */
  leftOffset?: number;
};

// Lime sparkles and a dot around the banner art.
export function GiftSparkles({ animated = true, leftOffset = 0 }: GiftSparklesProps) {
  return (
    <g>
      <g transform={`translate(${leftOffset} 0)`}>
        <path d="M26 64l2.6 6.2 6.2 2.6-6.2 2.6-2.6 6.2-2.6-6.2-6.2-2.6 6.2-2.6z" className={cn("fill-lime", animated && "gift-pop")} />
        <circle cx="44" cy="104" r="2.5" className={cn("fill-lime opacity-70", animated && "gift-pop-late")} />
      </g>
      <path d="M220 112l2 4.6 4.6 2-4.6 2-2 4.6-2-4.6-4.6-2 4.6-2z" className={cn("fill-lime opacity-80", animated && "gift-pop-late")} />
    </g>
  );
}
