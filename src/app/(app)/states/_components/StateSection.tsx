import type { ReactNode } from "react";
import { Panel } from "@/components/data-display/Panel";

type StateSectionProps = {
  title: string;
  hint?: string;
  children: ReactNode;
};

export function StateSection({ title, hint, children }: StateSectionProps) {
  return (
    <Panel title={title} action={hint ? <span className="text-small text-ink-2">{hint}</span> : undefined}>
      {children}
    </Panel>
  );
}
