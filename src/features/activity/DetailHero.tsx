import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";
import { ActivityIcon } from "./ActivityIcon";
import { StatusPill, type StatusTone } from "./StatusPill";

type DetailHeroProps = {
  icon: IconName;
  line: string;
  amount: number;
  tone: StatusTone;
  status: string;
  /** On wide screens, sits left-aligned beside its icon, to head a two-column page. */
  wide?: boolean;
};

// What happened, how much, and where it stands.
export function DetailHero({ icon, line, amount, tone, status, wide }: DetailHeroProps) {
  return (
    <div className={cn("flex flex-col items-center gap-2.5 pt-2 pb-1 text-center", wide && "xl:flex-row xl:gap-5 xl:text-left")}>
      <ActivityIcon icon={icon} large />
      <div className={cn("flex flex-col items-center gap-2.5", wide && "xl:items-start xl:gap-1")}>
        <p className="text-body font-medium text-ink-2">{line}</p>
        <div className={cn("flex flex-col items-center gap-2.5", wide && "xl:flex-row xl:gap-3")}>
          <p className="text-display font-semibold tabular-nums">{formatUsd(amount)}</p>
          <StatusPill tone={tone} label={status} />
        </div>
      </div>
    </div>
  );
}
