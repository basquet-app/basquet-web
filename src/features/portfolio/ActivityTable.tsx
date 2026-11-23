"use client";

import Link from "next/link";
import { EmptyNote } from "@/components/data-display/EmptyNote";
import { Icon } from "@/components/ui/Icon";
import { ActivityIcon } from "@/features/activity/ActivityIcon";
import { activityAmount, activityHref, activityTone } from "@/features/activity/activity-row";
import { useLocalTime } from "@/hooks/useLocalTime";
import { clockTime, groupByDay } from "@/lib/activity-groups";
import { cn } from "@/lib/cn";
import type { ActivityItem } from "@/types/portfolio";

// The Activity page on desktop: rows grouped by day, each with its amount, status and time in their own columns, opening its
// detail, plus View transaction (on Basescan) for anything that moved on Base. Phones keep the stacked list.
export function ActivityTable({ items }: { items: ActivityItem[] }) {
  const local = useLocalTime();
  if (!items.length) return <EmptyNote icon="swap" title="No activity yet" description="Your buys, sells, gifts, deposits and withdrawals will show up here." />;
  return (
    <table className="w-full border-separate border-spacing-0 text-left">
      <thead>
        <tr className="text-caption font-semibold tracking-label text-ink-3 uppercase">
          <th className="pb-3 font-semibold">Activity</th>
          <th className="pb-3 text-right font-semibold">Amount</th>
          <th className="pb-3 pl-8 font-semibold">Status</th>
          <th className="pb-3 font-semibold">Time</th>
          <th className="pb-3"><span className="sr-only">Transaction</span></th>
        </tr>
      </thead>
      {groupByDay(items, new Date(), !local).map((group) => (
        <tbody key={group.label}>
          <tr>
            <th colSpan={5} scope="colgroup" className="pt-5 pb-2 text-small font-semibold text-ink-2">
              {group.label}
            </th>
          </tr>
          {group.items.map((item) => {
            const href = activityHref(item);
            return (
              <tr key={item.id} className="group">
                <td className="border-t border-line py-3 pr-6">
                  <span className="flex min-w-0 items-center gap-3">
                    <ActivityIcon icon={item.icon} />
                    {href ? (
                      <Link href={href} className="truncate rounded-sm font-semibold transition-colors hover:text-ink-2 focus-ring">
                        {item.title}
                      </Link>
                    ) : (
                      <span className="truncate font-semibold">{item.title}</span>
                    )}
                  </span>
                </td>
                <td className="border-t border-line py-3 text-right font-semibold whitespace-nowrap tabular-nums">{activityAmount(item) ?? "–"}</td>
                <td className={cn("max-w-80 truncate border-t border-line py-3 pr-6 pl-8 text-small", activityTone(item) ?? "text-ink-2")} title={item.status}>
                  {item.status}
                </td>
                <td className="border-t border-line py-3 pr-6 text-small whitespace-nowrap text-ink-2">{clockTime(item.createdAt, !local)}</td>
                <td className="border-t border-line py-3 text-right">
                  {item.txUrl ? (
                    <a href={item.txUrl} target="_blank" rel="noreferrer" aria-label={`${item.title}: view the transaction on Basescan`} className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-small whitespace-nowrap text-ink-2 hover:text-ink focus-ring">
                      View transaction <Icon name="arrow-up-right" size={14} />
                    </a>
                  ) : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      ))}
    </table>
  );
}
