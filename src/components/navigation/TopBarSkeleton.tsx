import type { ReactNode } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { cn } from "@/lib/cn";
import { TOP_BAR } from "./TopBar";

type TopBarSkeletonProps = {
  title: ReactNode;
  /** The page's own button in place of Deposit, e.g. a Buy skeleton on Portfolio. */
  action?: ReactNode;
  flush?: boolean;
};

// TopBar while the page loads: the real title, then search, Ask and the main button as placeholders.
export function TopBarSkeleton({ title, action, flush }: TopBarSkeletonProps) {
  return (
    <div className={cn(TOP_BAR, flush ? "bg-canvas" : "sticky-fade")}>
      {typeof title === "string" ? <h1 className="text-heading">{title}</h1> : title}
      <Skeleton className="ml-auto h-12 w-95 rounded-sm" />
      <ButtonSkeleton icon>Ask</ButtonSkeleton>
      {action ?? <ButtonSkeleton icon>Deposit</ButtonSkeleton>}
    </div>
  );
}
