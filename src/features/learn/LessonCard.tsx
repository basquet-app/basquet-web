import { Glyph } from "@/components/ui/Glyph";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { Lesson } from "@/constants/lessons";
import { cn } from "@/lib/cn";

// One lesson as a glass panel: tinted icon, title, then a couple of short paragraphs.
export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <article id={lesson.id} className="glass glass-rim flex scroll-mt-24 gap-4 rounded-lg p-5 sm:p-6">
      <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[lesson.icon] ?? NEUTRAL_TONE)}>
        <Glyph icon={lesson.icon} />
      </span>
      <div className="flex min-w-0 flex-col gap-2">
        <h2 className="text-section">{lesson.title}</h2>
        {lesson.body.map((p) => (
          <p key={p} className="text-ink-2">
            {p}
          </p>
        ))}
      </div>
    </article>
  );
}
