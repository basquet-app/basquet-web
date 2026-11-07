import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type KickerProps = {
  tone?: "error" | "muted";
  children: ReactNode;
};

export function Kicker({ tone = "muted", children }: KickerProps) {
  return (
    <span
      className={cn(
        "text-caption font-semibold uppercase",
        "tracking-label",
        tone === "error" ? "text-down" : "text-ink-3",
      )}
    >
      {children}
    </span>
  );
}
