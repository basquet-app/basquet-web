import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export type StepState = "done" | "now" | "todo";

type ProgressStepsProps = {
  steps: { label: string; state: StepState }[];
};

const DOT: Record<StepState, string> = {
  done: "bg-lime text-on-lime",
  now: "shadow-selected",
  todo: "bg-glass-2 text-ink-3",
};

export function ProgressSteps({ steps }: ProgressStepsProps) {
  return (
    <ol className="flex w-full flex-col gap-0.5 text-left">
      {steps.map((step) => (
        <li key={step.label} className={cn("flex items-center gap-3 px-1 py-2.5 text-control", step.state === "todo" && "text-ink-3")}>
          <span className={cn("grid size-6 flex-none place-items-center rounded-full", DOT[step.state])}>
            {step.state === "done" ? <Icon name="check" size={14} strokeWidth={2.4} /> : null}
          </span>
          {step.label}
          {step.state === "now" ? <span className="sr-only">(in progress)</span> : null}
        </li>
      ))}
    </ol>
  );
}
