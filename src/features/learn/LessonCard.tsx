import { Glyph } from "@/components/ui/Glyph";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { Lesson } from "@/constants/lessons";
import { cn } from "@/lib/cn";

// One lesson as a flush row, like Settings and Activity: tinted icon, title, then a couple of short paragraphs, with a
// hairline between lessons instead of a card around each.
export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <article id={lesson.id} className="flex scroll-mt-24 gap-4 py-6 divider-inset-14">
      <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[lesson.icon] ?? NEUTRAL_TONE)}>
        <Glyph icon={lesson.icon} />
      </span>
      <div className="flex min-w-0 max-w-140 flex-col gap-2">
        <h2 className="text-section">{lesson.title}</h2>
        {lesson.body.map((p) => (
          <p key={p} className="text-body text-ink-2">
            {p}
          </p>
        ))}
      </div>
    </article>
  );
}
