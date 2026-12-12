import type { ReactNode } from "react";
import { Kicker } from "@/components/ui/Kicker";
import { StatusIcon, type StatusKind } from "@/components/ui/StatusIcon";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

type EmptyStateProps = {
  kind: StatusKind;
  icon: IconName;
  kicker?: string;
  title: string;
  description: string;
  actions?: ReactNode;
  size?: "panel" | "page";
  children?: ReactNode;
  visual?: ReactNode;
};

export function EmptyState({ kind, icon, kicker, title, description, actions, size = "panel", children, visual }: EmptyStateProps) {
  const page = size === "page";
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {visual ?? <StatusIcon kind={kind} icon={icon} size="lg" />}
      {kicker ? <Kicker tone={kind === "err" ? "error" : "muted"}>{kicker}</Kicker> : null}
      {page ? <h1 className="text-display sm:text-display-xl">{title}</h1> : <h2 className="text-heading">{title}</h2>}
      <p className={cn("text-ink-2", page ? "max-w-130 text-lead" : "max-w-85 text-body")}>{description}</p>
      {actions ? <div className="mt-3 flex flex-wrap justify-center gap-2.5">{actions}</div> : null}
      {children}
    </div>
  );
}
