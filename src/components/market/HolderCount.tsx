import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

// How many people hold a basket: the people icon, then the count. Nothing at zero, where "0 holders" only looks empty.
export function HolderCount({ count, className }: { count: number; className?: string }) {
  if (count === 0) return null;
  return (
    <span aria-label={`${count.toLocaleString("en-US")} holders`} className={cn("inline-flex items-center gap-1.5 tabular-nums", className)}>
      <Icon name="users" size={14} />
      {count.toLocaleString("en-US")}
    </span>
  );
}
