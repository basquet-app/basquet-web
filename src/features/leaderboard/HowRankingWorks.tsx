import { ListRow } from "@/components/data-display/ListRow";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Glyph } from "@/components/ui/Glyph";
import { cn } from "@/lib/cn";

const STEPS = [
  { icon: "basket", tone: "bg-sky/15 text-sky", title: "Hold a basket", detail: "Build your own or copy one you like" },
  { icon: "trend-up", tone: "bg-up-soft text-up", title: "We track its return", detail: "Ranked by basket return, not dollars" },
  { icon: "trophy", tone: "bg-gold/15 text-gold", title: "Top 3 get a medal", detail: "Gold, silver and bronze by their name" },
] as const;

export function HowRankingWorks() {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size="sm" title="How ranking works" />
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
    </section>
  );
}
