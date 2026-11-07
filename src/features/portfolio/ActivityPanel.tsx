import { ListRow } from "@/components/data-display/ListRow";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Glyph } from "@/components/ui/Glyph";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import { cn } from "@/lib/cn";
import type { ActivityItem } from "@/types/portfolio";

type ActivityPanelProps = {
  items: ActivityItem[];
  /** "sm" in the side column, to match the boxed cards' titles. */
  size?: "md" | "sm";
};

export function ActivityPanel({ items, size }: ActivityPanelProps) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size={size} title="Activity" />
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
          />
        ))}
      </div>
    </section>
  );
}
