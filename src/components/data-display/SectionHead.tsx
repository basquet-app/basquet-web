import type { ReactNode } from "react";

type SectionHeadProps = {
  title: string;
  /** Small muted count shown right after the title. */
  count?: number;
  action?: ReactNode;
  as?: "h2" | "h3";
  /** "sm" for compact side-rail lists. */
  size?: "md" | "sm";
};

export function SectionHead({ title, count, action, as: Heading = "h2", size = "md" }: SectionHeadProps) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <Heading className={size === "sm" ? "text-section" : "text-title"}>
        {title}
        {count != null ? <span className="ml-2 font-normal text-ink-3 tabular-nums">{count}</span> : null}
      </Heading>
      {action}
    </div>
  );
}
