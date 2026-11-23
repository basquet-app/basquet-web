import { ListRow } from "@/components/data-display/ListRow";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Glyph } from "@/components/ui/Glyph";
import { cn } from "@/lib/cn";

const STEPS = [
  { icon: "gift", tone: "bg-violet/15 text-violet", title: "You send it", detail: "To a @username, or as a link" },
  { icon: "check", tone: "bg-up-soft text-up", title: "They claim it", detail: "One tap. New friends get a wallet too." },
  { icon: "basket", tone: "bg-sky/15 text-sky", title: "It’s theirs", detail: "They can hold, sell or add to it" },
] as const;

export function HowGiftsWork() {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size="sm" title="How gifts work" />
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
