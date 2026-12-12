import type { ReactNode } from "react";
import type { IconName } from "@/constants/icons";
import { formatUsd } from "@/lib/format";
import { ActivityIcon } from "./ActivityIcon";
import { StatusPill, type StatusTone } from "./StatusPill";

type DetailHeroProps = {
  icon: IconName;
  /** Shown instead of the icon, e.g. an order's stock logos. */
  visual?: ReactNode;
  line: string;
  amount: number;
  tone: StatusTone;
  status: string;
};

// What happened, how much, and where it stands, centred: the logos or icon, the line, the amount, then the status.
export function DetailHero({ icon, visual, line, amount, tone, status }: DetailHeroProps) {
  return (
    <div className="flex flex-col items-center gap-2 pt-2 text-center">
      <div className="mb-2">{visual ?? <ActivityIcon icon={icon} large />}</div>
      <p className="text-lead font-medium text-ink-2">{line}</p>
      <p className="text-page font-semibold tabular-nums wrap-anywhere sm:text-display-xl">{formatUsd(amount)}</p>
      <StatusPill plain tone={tone} label={status} />
    </div>
  );
}
