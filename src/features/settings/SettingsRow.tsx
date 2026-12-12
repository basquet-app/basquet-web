import Link from "next/link";
import type { ReactNode } from "react";
import { Glyph } from "@/components/ui/Glyph";
import { Icon } from "@/components/ui/Icon";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

type SettingsRowProps = {
  icon: IconName;
  title: string;
  detail?: ReactNode;
  end?: ReactNode;
  href?: string;
  onClick?: () => void;
  danger?: boolean;
};

const LINK_ROW = "rounded-sm transition-colors hover:text-lime focus-ring";

// Flush settings row: tinted duotone icon like notifications, title and detail, with an optional control at the end.
export function SettingsRow({ icon, title, detail, end, href, onClick, danger }: SettingsRowProps) {
  const body = (
    <>
      <span className={cn("grid size-10 flex-none place-items-center rounded-full", danger ? "bg-down-soft text-down" : (ICON_TONES[icon] ?? NEUTRAL_TONE))}>
        <Glyph icon={icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block text-control font-semibold", danger && "text-down")}>{title}</span>
        {detail ? <span className="mt-0.5 block text-small text-ink-2 wrap-anywhere">{detail}</span> : null}
      </span>
      {end}
      {href ? <Icon name="chevron-right" size={18} className="text-ink-3" /> : null}
    </>
  );
  const row = "flex items-center gap-4 py-4";
  return (
    <li className="divider-inset-14">
      {href ? (
        <Link href={href} className={cn(row, LINK_ROW)}>
          {body}
        </Link>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={cn(row, LINK_ROW, "w-full text-left")}>
          {body}
        </button>
      ) : (
        <div className={row}>{body}</div>
      )}
    </li>
  );
}
