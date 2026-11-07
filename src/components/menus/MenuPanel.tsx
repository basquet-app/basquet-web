import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type MenuPanelProps = {
  label: string;
  className?: string;
  children: ReactNode;
};

export function MenuPanel({ label, className, children }: MenuPanelProps) {
  return (
    <div role="menu" aria-label={label} className={cn("surface-popover glass-rim absolute z-40 flex min-w-50 flex-col rounded-md p-1.5", className)}>
      {children}
    </div>
  );
}
