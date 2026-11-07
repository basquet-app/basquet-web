import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

type ListRowProps = {
  icon?: IconName;
  leading?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  end?: ReactNode;
  chevron?: boolean;
  /** Let the subtitle wrap instead of truncating. */
  wrap?: boolean;
  /** Body-size title for side-rail lists, matching table rows. */
  compact?: boolean;
  className?: string;
};

export function ListRow({ icon, leading, title, subtitle, end, chevron = false, wrap = false, compact = false, className }: ListRowProps) {
  return (
    <div className={cn("flex min-h-15 items-center gap-3 px-4 py-2.5", icon || leading ? "divider-inset-17" : "not-first:border-t not-first:border-line", className)}>
      {icon ? (
        <span className="grid size-10 flex-none place-items-center rounded-full bg-glass-2 text-ink shadow-hairline">
          <Icon name={icon} />
        </span>
      ) : (
        leading
      )}
      <div className="min-w-0 flex-1">
        <div className={cn("truncate font-semibold", !compact && "text-lead")}>{title}</div>
        {subtitle ? <div className={cn("text-small text-ink-2", !wrap && "truncate")}>{subtitle}</div> : null}
      </div>
      {end}
      {chevron ? <Icon name="chevron-right" size={18} className="text-ink-3" /> : null}
    </div>
  );
}
