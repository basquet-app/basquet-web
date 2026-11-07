import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardGridProps = {
  inRail?: boolean;
  children: ReactNode;
};

export function CardGrid({ inRail, children }: CardGridProps) {
  return <div className={cn("grid gap-4 sm:grid-cols-2", inRail ? "2xl:grid-cols-3" : "xl:grid-cols-3")}>{children}</div>;
}
