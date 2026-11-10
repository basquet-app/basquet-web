import { cn } from "@/lib/cn";

export function MoreBadge({ count, size }: { count: number; size: "sm" | "md" }) {
  return (
    <span className={cn("grid flex-none place-items-center rounded-full bg-glass-3 font-semibold text-ink-2", size === "sm" ? "size-6 text-tiny" : "size-7 text-caption")}>+{count}</span>
  );
}
