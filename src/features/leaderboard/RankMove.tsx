import { cn } from "@/lib/cn";

type RankMoveProps = {
  change?: number;
};

// Places gained or lost since last week: ▲2 green, ▼2 red, a dash when unchanged.
export function RankMove({ change = 0 }: RankMoveProps) {
  const label = change > 0 ? `Up ${change} since last week` : change < 0 ? `Down ${-change} since last week` : "No change since last week";
  return (
    <span aria-label={label} className={cn("text-micro font-bold tabular-nums", change > 0 ? "text-up" : change < 0 ? "text-down" : "text-ink-3")}>
      {change > 0 ? `▲${change}` : change < 0 ? `▼${-change}` : "–"}
    </span>
  );
}
