import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Sample words drawn as bars, for text that may wrap: it wraps exactly like the real words and each line gets its own bar.
export function SkeletonWords({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden className={cn("animate-pulse rounded-full bg-glass-2 box-decoration-clone text-transparent select-none motion-reduce:animate-none", className)}>
      {children}
    </span>
  );
}
