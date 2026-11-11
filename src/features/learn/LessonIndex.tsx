import { SectionHead } from "@/components/data-display/SectionHead";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LESSONS } from "@/constants/lessons";

// The side column: jump to a lesson, then a way in.
export function LessonIndex() {
  return (
    <section className="flex flex-col gap-4">
      <SectionHead size="sm" title="Lessons" />
      <ol className="flex flex-col gap-1">
        {LESSONS.map((l, i) => (
          <li key={l.id}>
            <a href={`#${l.id}`} className="flex gap-3 rounded-sm py-1.5 text-control text-ink-2 transition-colors hover:text-ink focus-ring">
              <span className="w-4 text-ink-3 tabular-nums">{i + 1}</span>
              {l.title}
            </a>
          </li>
        ))}
      </ol>
      <ButtonLink href="/baskets" icon="basket" className="self-start">
        Explore baskets
      </ButtonLink>
    </section>
  );
}
