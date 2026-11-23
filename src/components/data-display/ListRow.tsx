import Link from "next/link";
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
  /** An outside page this row opens in a new tab; the row becomes a link and shows a chevron. */
  externalHref?: string;
  /** A page in the app this row opens; the row becomes a link and shows a chevron. */
  href?: string;
  linkLabel?: string;
};

export function ListRow({ icon, leading, title, subtitle, end, chevron = false, wrap = false, compact = false, className, externalHref, href, linkLabel }: ListRowProps) {
  const classes = cn("flex min-h-15 items-center gap-3 px-4 py-2.5", icon || leading ? "divider-inset-17" : "not-first:border-t not-first:border-line", (externalHref || href) && "transition-colors hover:bg-glass-2 focus-ring", className);
  const body = (
    <>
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
      {chevron || externalHref || href ? <Icon name="chevron-right" size={18} className="text-ink-3" /> : null}
    </>
  );
  if (href)
    return (
      <Link href={href} aria-label={linkLabel} className={classes}>
        {body}
      </Link>
    );
  return externalHref ? (
    <a href={externalHref} target="_blank" rel="noreferrer" aria-label={linkLabel} className={classes}>
      {body}
    </a>
  ) : (
    <div className={classes}>{body}</div>
  );
}
