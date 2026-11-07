import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Leader } from "@/types/social";
import { ReplayOnHover } from "@/components/motion/ReplayOnHover";
import { TrophyIllustration } from "./TrophyIllustration";

type RankHeroProps = {
  mine: Leader;
  /** The person one place above, so the gap feels reachable. */
  ahead?: Leader;
  /** Everyone on the leaderboard. */
  investors: number;
};

function movement(change = 0) {
  if (change > 0) return `Up ${change} ${change === 1 ? "place" : "places"} this week.`;
  if (change < 0) return `Down ${-change} ${change === -1 ? "place" : "places"} this week.`;
  return "Same place as last week.";
}

// Your standing as a short story: rank, how you moved, and how close the next spot is.
export function RankHero({ mine, ahead, investors }: RankHeroProps) {
  const gap = ahead ? (ahead.returnPct - mine.returnPct).toFixed(1) : null;
  return (
    <section className="glass glass-rim relative overflow-hidden rounded-lg p-5 sm:p-6">
      <span aria-hidden className="gift-glow pointer-events-none absolute inset-0" />
      <div className="relative flex items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-caption font-semibold tracking-label text-lime uppercase">Your rank</p>
          <h2 className="text-heading">
            #{mine.rank} of {investors.toLocaleString("en-US")} investors
          </h2>
          <p className="text-control text-ink-2">
            {movement(mine.rankChange)}
            {ahead && gap ? ` ${gap}% behind ${ahead.name.split(" ")[0]} at #${ahead.rank}.` : ""}
          </p>
          <div className="mt-3">
            <ButtonLink href={mine.basketId ? `/baskets/${mine.basketId}` : "/baskets"} icon="basket">
              View {mine.basketName}
            </ButtonLink>
          </div>
        </div>
        <div className="-my-4 pr-2 max-sm:hidden lg:pr-4">
          <ReplayOnHover>
            <TrophyIllustration />
          </ReplayOnHover>
        </div>
      </div>
    </section>
  );
}
