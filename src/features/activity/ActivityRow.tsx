"use client";

import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
import { HIDDEN_AMOUNT } from "@/constants/copy";
import { ListRow } from "@/components/data-display/ListRow";
import type { ActivityItem } from "@/types/portfolio";
import { activityAmount, activityHref, activityTone } from "./activity-row";
import { ExplorerLink } from "@/features/activity/ExplorerLink";
import { ActivityIcon } from "./ActivityIcon";

// One line of Activity on phones and beside Portfolio: what happened, its status and time, and the amount.
export function ActivityRow({ item, when }: { item: ActivityItem; when: string }) {
  const { hidden } = useBalanceVisibility();
  const amount = activityAmount(item);
  const row = (
    <ListRow
      leading={<ActivityIcon icon={item.icon} />}
      title={item.title}
      subtitle={<span className={activityTone(item)}>{[item.detail, when].filter(Boolean).join(" · ")}</span>}
      end={amount ? <span className="flex-none font-semibold tabular-nums">{hidden ? HIDDEN_AMOUNT : amount}</span> : undefined}
      href={activityHref(item)}
      compact
      chevron={item.txHash ? false : undefined}
      className={item.txHash ? "min-w-0 flex-1 pr-0.5" : undefined}
    />
  );
  if (!item.txHash) return row;
  return (
    <div className="flex items-center pr-2 divider-inset-17">
      {row}
      <ExplorerLink hash={item.txHash} size="icon" context={item.title} />
    </div>
  );
}
