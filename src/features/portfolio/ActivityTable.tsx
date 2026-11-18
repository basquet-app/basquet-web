import { EmptyNote } from "@/components/data-display/EmptyNote";
import { Glyph } from "@/components/ui/Glyph";
import { Icon } from "@/components/ui/Icon";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import { cn } from "@/lib/cn";
import type { ActivityItem } from "@/types/portfolio";

// The Activity page on desktop: one row per buy, sell, gift, deposit or withdrawal, with its amount, status and date in their own
// columns, and View transaction (on Basescan) for anything that moved on Base. Phones keep the stacked list.
export function ActivityTable({ items }: { items: ActivityItem[] }) {
  if (!items.length) return <EmptyNote icon="swap" title="No activity yet" description="Your buys, sells, gifts, deposits and withdrawals will show up here." />;
  return (
    <table className="w-full border-separate border-spacing-0 text-left">
      <thead>
        <tr className="text-caption font-semibold tracking-label text-ink-3 uppercase">
          <th className="pb-3 font-semibold">Activity</th>
          <th className="pb-3 text-right font-semibold">Amount</th>
          <th className="pb-3 pl-8 font-semibold">Status</th>
          <th className="pb-3 font-semibold">Date</th>
          <th className="pb-3"><span className="sr-only">Transaction</span></th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="group">
            <td className="border-t border-line py-3 pr-6">
              <span className="flex min-w-0 items-center gap-3">
                <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[item.icon] ?? NEUTRAL_TONE)}>
                  <Glyph icon={item.icon} />
                </span>
                <span className="truncate font-semibold">{item.title}</span>
              </span>
            </td>
            <td className="border-t border-line py-3 text-right font-semibold tabular-nums">{item.amount ?? "–"}</td>
            <td className={cn("max-w-80 truncate border-t border-line py-3 pr-6 pl-8 text-small", item.status.startsWith("Failed") ? "text-down" : "text-ink-2")} title={item.status}>
              {item.status}
            </td>
            <td className="border-t border-line py-3 pr-6 text-small whitespace-nowrap text-ink-2">{item.date}</td>
            <td className="border-t border-line py-3 text-right">
              {item.txUrl ? (
                <a href={item.txUrl} target="_blank" rel="noreferrer" aria-label={`${item.title}: view the transaction on Basescan`} className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-small text-ink-2 hover:text-ink focus-ring">
                  View transaction <Icon name="arrow-up-right" size={14} />
                </a>
              ) : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
