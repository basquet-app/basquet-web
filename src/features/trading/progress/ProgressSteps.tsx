import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import { cn } from "@/lib/cn";

export type ProgressStep = { title: string; detail: string };

// A checklist: steps before `active` are ticked, `active` spins, the rest wait in grey.
export function ProgressSteps({ steps, active }: { steps: ProgressStep[]; active: number }) {
  return (
    <ol className="flex flex-col gap-5 px-1">
      {steps.map((s, i) => {
        const done = i < active;
        const now = i === active;
        return (
          <li key={s.title} className="step-in relative flex gap-3.5" aria-current={now ? "step" : undefined}>
            {i < steps.length - 1 ? (
              <span aria-hidden className={cn("absolute top-8 -bottom-4 left-[11px] w-0.5 rounded-full transition-colors duration-300", done ? "bg-lime" : "bg-line")} />
            ) : null}
            <span className="grid size-6 shrink-0 place-items-center">
              {done ? (
                <span className="check-pop grid size-6 place-items-center rounded-full bg-lime text-on-lime">
                  <Icon name="check" size={14} strokeWidth={3} />
                </span>
              ) : now ? (
                <Spinner className="size-5 border-2 border-glass-3 border-t-lime" />
              ) : (
                <span className="size-5 rounded-full border-2 border-line" />
              )}
            </span>
            <span className={cn("flex flex-col gap-0.5 transition-opacity", !done && !now && "opacity-45")}>
              <span className="text-control font-semibold">{s.title}</span>
              <span className="text-small text-ink-2">{s.detail}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
