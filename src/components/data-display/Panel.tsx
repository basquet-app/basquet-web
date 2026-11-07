import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type PanelProps = {
  title?: string;
  /** Small muted count shown right after the title. */
  count?: number;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function Panel({ title, count, action, className, children }: PanelProps) {
  return (
    <section
className={cn("glass glass-rim rounded-lg p-5 sm:p-6", className)}
    >
      {title ? (
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-section">
            {title}
            {count != null ? <span className="ml-2 font-normal text-ink-3 tabular-nums">{count}</span> : null}
          </h2>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}
