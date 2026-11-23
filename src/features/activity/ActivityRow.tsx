import { ListRow } from "@/components/data-display/ListRow";
import type { ActivityItem } from "@/types/portfolio";
import { activityAmount, activityHref, activityTone } from "./activity-row";
import { ActivityIcon } from "./ActivityIcon";

// One line of Activity on phones and beside Portfolio: what happened, its status and time, and the amount.
export function ActivityRow({ item, when }: { item: ActivityItem; when: string }) {
  const amount = activityAmount(item);
  return (
    <ListRow
      leading={<ActivityIcon icon={item.icon} />}
      title={item.title}
      subtitle={<span className={activityTone(item)}>{[item.detail, when].filter(Boolean).join(" · ")}</span>}
      end={amount ? <span className="flex-none font-semibold tabular-nums">{amount}</span> : undefined}
      href={activityHref(item)}
      compact
    />
  );
}
