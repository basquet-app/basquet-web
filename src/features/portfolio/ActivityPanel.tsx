import { ListRow } from "@/components/data-display/ListRow";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Glyph } from "@/components/ui/Glyph";
import type { ActivityItem } from "@/types/portfolio";

type ActivityPanelProps = {
  items: ActivityItem[];
};

export function ActivityPanel({ items }: ActivityPanelProps) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead title="Activity" />
      <div className="-ml-4 flex flex-col">
        {items.map((item) => (
          <ListRow
            key={item.id}
            leading={
              <span className="grid size-10 flex-none place-items-center rounded-full bg-glass-2 text-ink-2 shadow-hairline">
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
