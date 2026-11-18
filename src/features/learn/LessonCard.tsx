import { Glyph } from "@/components/ui/Glyph";
import { Icon } from "@/components/ui/Icon";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { Lesson } from "@/constants/lessons";
import { cn } from "@/lib/cn";

// Each lesson (and each paragraph, as one opens) arrives a beat after the one before.
const DELAYS = ["", "[animation-delay:60ms]", "[animation-delay:120ms]", "[animation-delay:180ms]", "[animation-delay:240ms]", "[animation-delay:300ms]", "[animation-delay:360ms]", "[animation-delay:420ms]"];
const delayAt = (i: number) => DELAYS[Math.min(i, DELAYS.length - 1)];

// One lesson as an accordion row: tinted icon and title, sliding open to a couple of short paragraphs.
export function LessonCard({ lesson, open, index = 0 }: { lesson: Lesson; open?: boolean; index?: number }) {
  return (
    <details id={lesson.id} open={open} className={cn("group lesson-accordion scroll-mt-24 divider-inset-14 animate-lesson-in", delayAt(index))}>
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-sm py-4 focus-ring [&::-webkit-details-marker]:hidden">
        <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[lesson.icon] ?? NEUTRAL_TONE)}>
          <Glyph icon={lesson.icon} />
        </span>
        <h2 className="min-w-0 flex-1 text-body font-semibold">{lesson.title}</h2>
        <Icon name="chevron-right" size={18} className="flex-none text-ink-3 transition-transform duration-300 group-open:rotate-90 motion-reduce:transition-none" />
      </summary>
      <div className="flex max-w-140 flex-col gap-2 pb-5 pl-14">
        {lesson.body.map((p, i) => (
          <p key={p} className={cn("text-body text-ink-2 group-open:animate-lesson-in", delayAt(i + 1))}>
            {p}
          </p>
        ))}
      </div>
    </details>
  );
}
