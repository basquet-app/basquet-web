import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Skeleton } from "./Skeleton";

type SkeletonTextProps = {
  /** The text size and width, e.g. "text-small w-24", so the line keeps its real line height. */
  className?: string;
  /** The words it stands for, invisible, when the bar should be exactly their width. */
  children?: ReactNode;
};

// One line of text: a box one line-height tall with a rounded bar where the words go.
export function SkeletonText({ className, children }: SkeletonTextProps) {
  return (
    <div aria-hidden className={cn("flex h-lh max-w-full items-center", children != null && "w-fit", className)}>
      <Skeleton className="h-3/5 w-full overflow-hidden rounded-full whitespace-nowrap">{children}</Skeleton>
    </div>
  );
}
