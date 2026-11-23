"use client";

import { EmptyNote } from "@/components/data-display/EmptyNote";
import { SectionHead } from "@/components/data-display/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { ActivityRow } from "@/features/activity/ActivityRow";
import { useLocalTime } from "@/hooks/useLocalTime";
import { clockTime, dayLabel, groupByDay } from "@/lib/activity-groups";
import type { ActivityItem } from "@/types/portfolio";

type ActivityPanelProps = {
  items: ActivityItem[];
  /** Off on the phone Activity screen, where the app bar already says it. */
  showTitle?: boolean;
  /** Only the latest few, with See all opening the Activity page (beside Portfolio). */
  limit?: number;
  /** Rows under a heading per day (Today, Yesterday, Nov 18), each showing just its clock time. */
  grouped?: boolean;
};

export function ActivityPanel({ items, showTitle = true, limit, grouped = false }: ActivityPanelProps) {
  const local = useLocalTime();
  const shown = limit ? items.slice(0, limit) : items;
  const more = shown.length < items.length;
  const now = new Date();
  return (
    <section className="flex flex-col gap-2">
      {showTitle ? <SectionHead size="sm" title="Activity" action={more ? <TextLink href="/activity">See all</TextLink> : undefined} /> : null}
      {items.length ? null : <EmptyNote icon="swap" title="No activity yet" description="Your buys, sells, gifts, deposits and withdrawals will show up here." />}
      {grouped ? (
        groupByDay(shown, now, !local).map((group) => (
          <div key={group.label} className="flex flex-col">
            <h2 className="pt-3 pb-1 text-small font-semibold text-ink-2">{group.label}</h2>
            <div className="-mx-4 flex flex-col">
              {group.items.map((item) => (
                <ActivityRow key={item.id} item={item} when={clockTime(item.createdAt, !local)} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="-mx-4 flex flex-col">
          {shown.map((item) => (
            <ActivityRow key={item.id} item={item} when={`${dayLabel(item.createdAt, now, !local)}, ${clockTime(item.createdAt, !local)}`} />
          ))}
        </div>
      )}
    </section>
  );
}
