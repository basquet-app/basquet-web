import type { ReactNode } from "react";

type StateCellProps = {
  label: string;
  children: ReactNode;
};

export function StateCell({ label, children }: StateCellProps) {
  return (
    <div className="flex flex-col items-start gap-2">
      <span className="text-caption font-semibold tracking-ticker text-ink-3 uppercase">{label}</span>
      {children}
    </div>
  );
}
