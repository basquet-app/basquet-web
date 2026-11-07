import { TextLink } from "@/components/ui/TextLink";
import { LeaderboardRow } from "@/components/social/LeaderboardRow";
import { SectionHead } from "@/components/data-display/SectionHead";
import type { Leader } from "@/types/social";

type LeaderboardPanelProps = {
  leaders: Leader[];
};

export function LeaderboardPanel({ leaders }: LeaderboardPanelProps) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size="sm" title="Top investors" action={<TextLink href="/leaderboard">See all</TextLink>} />
      <div className="-mx-4 flex flex-col">
        {leaders.map((l) => (
          <LeaderboardRow key={l.handle} {...l} />
        ))}
      </div>
    </section>
  );
}
