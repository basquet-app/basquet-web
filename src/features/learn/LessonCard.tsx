import { Glyph } from "@/components/ui/Glyph";
import { Icon } from "@/components/ui/Icon";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { Lesson } from "@/constants/lessons";
import { cn } from "@/lib/cn";

// One lesson as an accordion row: tinted icon and title, opening to a couple of short paragraphs.
export function LessonCard({ lesson, open }: { lesson: Lesson; open?: boolean }) {
  return (
    <details id={lesson.id} open={open} className="group scroll-mt-24 divider-inset-14">
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-sm py-4 focus-ring [&::-webkit-details-marker]:hidden">
        <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[lesson.icon] ?? NEUTRAL_TONE)}>
          <Glyph icon={lesson.icon} />
        </span>
        <h2 className="min-w-0 flex-1 text-body font-semibold">{lesson.title}</h2>
        <Icon name="chevron-right" size={18} className="flex-none text-ink-3 transition-transform duration-150 group-open:rotate-90 motion-reduce:transition-none" />
      </summary>
      <div className="flex max-w-140 flex-col gap-2 pb-5 pl-14">
        {lesson.body.map((p) => (
          <p key={p} className="text-body text-ink-2">
            {p}
          </p>
        ))}
      </div>
    </details>
  );
}
