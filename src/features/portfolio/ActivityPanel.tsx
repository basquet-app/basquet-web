import { ListRow } from "@/components/data-display/ListRow";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Glyph } from "@/components/ui/Glyph";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import { cn } from "@/lib/cn";
import type { ActivityItem } from "@/types/portfolio";

type ActivityPanelProps = {
  items: ActivityItem[];
};

export function ActivityPanel({ items }: ActivityPanelProps) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size="sm" title="Activity" />
      <div className="-mx-4 flex flex-col">
        {items.map((item) => (
          <ListRow
            key={item.id}
            leading={
              <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[item.icon] ?? NEUTRAL_TONE)}>
                <Glyph icon={item.icon} />
              </span>
            }
            title={item.title}
            subtitle={item.detail}
            compact
          />
        ))}
      </div>
    </section>
  );
}
