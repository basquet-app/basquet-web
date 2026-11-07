import { cn } from "@/lib/cn";

type RankMoveProps = {
  change?: number;
};

// Places gained or lost since last week, under the return: "▲ 2" green, "▼ 2" red, nothing when unchanged.
export function RankMove({ change = 0 }: RankMoveProps) {
  if (change === 0) return null;
  const up = change > 0;
  return (
    <span className={cn("text-caption font-semibold tabular-nums", up ? "text-up" : "text-down")}>
      <span aria-hidden>{up ? "▲" : "▼"} </span>
      <span className="sr-only">{up ? "Up" : "Down"} </span>
      {Math.abs(change)}
      <span className="sr-only"> since last week</span>
    </span>
  );
}
