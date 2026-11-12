import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const TONES = { neutral: "text-ink", up: "text-up", down: "text-down" };

// One headline number with what it counts and a line of context.
export function Stat({ label, value, hint, tone = "neutral" }: { label: string; value: ReactNode; hint?: ReactNode; tone?: keyof typeof TONES }) {
  return (
    <div className="glass glass-rim flex min-w-0 flex-col gap-1 rounded-lg p-4">
      <span className="truncate text-small text-ink-2">{label}</span>
      <span className={cn("text-title font-semibold tabular-nums xl:text-heading", TONES[tone])}>{value}</span>
      {hint ? <span className="truncate text-caption text-ink-3">{hint}</span> : null}
    </div>
  );
}

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{children}</div>;
}
