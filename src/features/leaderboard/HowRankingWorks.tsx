import { ListRow } from "@/components/data-display/ListRow";
import { Panel } from "@/components/data-display/Panel";
import { Glyph } from "@/components/ui/Glyph";
import { cn } from "@/lib/cn";

const STEPS = [
  { icon: "basket", tone: "bg-sky/15 text-sky", title: "Hold a basket", detail: "Build your own or copy one you like" },
  { icon: "trend-up", tone: "bg-up-soft text-up", title: "We track its return", detail: "Ranked by basket return, not dollars" },
  { icon: "trophy", tone: "bg-gold/15 text-gold", title: "Seasons reset", detail: "Everyone starts fresh each season" },
] as const;

export function HowRankingWorks() {
  return (
    <Panel title="How ranking works">
      <div className="-mx-4 flex flex-col">
        {STEPS.map((s) => (
          <ListRow
            key={s.title}
            leading={
              <span className={cn("grid size-10 flex-none place-items-center rounded-full", s.tone)}>
                <Glyph icon={s.icon} />
              </span>
            }
            title={s.title}
            subtitle={s.detail}
          />
        ))}
      </div>
    </Panel>
  );
}
