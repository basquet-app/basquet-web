import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SkeletonProps = {
  className?: string;
  /** Real text kept invisible inside, so the block is exactly as wide as what it stands in for. */
  children?: ReactNode;
};

export function Skeleton({ className, children }: SkeletonProps) {
  return (
    <div aria-hidden className={cn("animate-pulse rounded-lg bg-glass-2 motion-reduce:animate-none", className)}>
      {children != null ? <span className="invisible contents">{children}</span> : null}
    </div>
  );
}
