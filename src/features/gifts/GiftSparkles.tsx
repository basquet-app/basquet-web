import { cn } from "@/lib/cn";

type GiftSparklesProps = {
  /** Pop in at the end of the opening; off for still artwork like the leaderboard trophy. */
  animated?: boolean;
};

// Lime sparkles and a dot around the banner art.
export function GiftSparkles({ animated = true }: GiftSparklesProps) {
  return (
    <g>
      <path d="M26 64l2.6 6.2 6.2 2.6-6.2 2.6-2.6 6.2-2.6-6.2-6.2-2.6 6.2-2.6z" className={cn("fill-lime", animated && "gift-pop")} />
      <path d="M220 112l2 4.6 4.6 2-4.6 2-2 4.6-2-4.6-4.6-2 4.6-2z" className={cn("fill-lime opacity-80", animated && "gift-pop-late")} />
      <circle cx="44" cy="104" r="2.5" className={cn("fill-lime opacity-70", animated && "gift-pop-late")} />
    </g>
  );
}
