import type { ReactNode } from "react";

type SectionHeadProps = {
  title: string;
  /** Muted count shown at the right end of the heading row. */
  count?: number;
  action?: ReactNode;
  as?: "h2" | "h3";
  /** "sm" for compact side-rail lists. */
  size?: "md" | "sm";
};

export function SectionHead({ title, count, action, as: Heading = "h2", size = "md" }: SectionHeadProps) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <Heading className={size === "sm" ? "text-section" : "text-title"}>{title}</Heading>
      {count != null || action ? (
        <div className="flex items-baseline gap-4">
          {count != null ? <span className="text-body font-semibold text-ink-3 tabular-nums">{count}</span> : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}
