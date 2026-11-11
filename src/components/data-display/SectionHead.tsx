import type { ReactNode } from "react";

type SectionHeadProps = {
  title: ReactNode;
  action?: ReactNode;
  as?: "h2" | "h3";
  /** "sm" for compact side-rail lists. */
  size?: "md" | "sm";
};

export function SectionHead({ title, action, as: Heading = "h2", size = "md" }: SectionHeadProps) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <Heading className={size === "sm" ? "text-section" : "text-title"}>{title}</Heading>
      {action}
    </div>
  );
}
