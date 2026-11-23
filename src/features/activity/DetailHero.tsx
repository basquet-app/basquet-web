import type { IconName } from "@/constants/icons";
import { formatUsd } from "@/lib/format";
import { ActivityIcon } from "./ActivityIcon";
import { StatusPill, type StatusTone } from "./StatusPill";

type DetailHeroProps = { icon: IconName; line: string; amount: number; tone: StatusTone; status: string };

// What happened, how much, and where it stands.
export function DetailHero({ icon, line, amount, tone, status }: DetailHeroProps) {
  return (
    <div className="flex flex-col items-center gap-2.5 pt-2 pb-1 text-center">
      <ActivityIcon icon={icon} large />
      <p className="text-body font-medium text-ink-2">{line}</p>
      <p className="text-display font-semibold tabular-nums">{formatUsd(amount)}</p>
      <StatusPill tone={tone} label={status} />
    </div>
  );
}
