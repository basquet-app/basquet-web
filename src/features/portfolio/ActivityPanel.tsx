import { EmptyNote } from "@/components/data-display/EmptyNote";
import { ListRow } from "@/components/data-display/ListRow";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Glyph } from "@/components/ui/Glyph";
import { TextLink } from "@/components/ui/TextLink";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import { cn } from "@/lib/cn";
import type { ActivityItem } from "@/types/portfolio";

type ActivityPanelProps = {
  items: ActivityItem[];
  /** Off on the phone Activity screen, where the app bar already says it. */
  showTitle?: boolean;
  /** Only the latest few, with See all opening the Activity page (beside Portfolio). */
  limit?: number;
};

export function ActivityPanel({ items, showTitle = true, limit }: ActivityPanelProps) {
  const shown = limit ? items.slice(0, limit) : items;
  const more = shown.length < items.length;
  return (
    <section className="flex flex-col gap-2">
      {showTitle ? <SectionHead size="sm" title="Activity" action={more ? <TextLink href="/activity">See all</TextLink> : undefined} /> : null}
      {items.length ? null : <EmptyNote icon="swap" title="No activity yet" description="Your buys, sells, gifts, deposits and withdrawals will show up here." />}
      <div className="-mx-4 flex flex-col">
        {shown.map((item) => (
          <ListRow
            key={item.id}
            leading={
              <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[item.icon] ?? NEUTRAL_TONE)}>
                <Glyph icon={item.icon} />
              </span>
            }
            title={item.title}
            subtitle={item.detail}
            // Anything that moved on Base opens its transaction on the block explorer.
            externalHref={item.txUrl}
            linkLabel={`${item.title}: view the transaction on Basescan`}
            compact
          />
        ))}
      </div>
    </section>
  );
}
