import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

type MenuItemProps = {
  icon?: IconName;
  tone?: "default" | "danger";
  href?: string;
  onSelect?: () => void;
  /** Marks the current choice in a pick-one menu with a filled row. */
  selected?: boolean;
  children: ReactNode;
};

export function MenuItem({ icon, tone = "default", href, onSelect, selected, children }: MenuItemProps) {
  const className = cn(
    "flex min-h-11 items-center gap-3 rounded-sm px-4 text-left text-body font-medium transition-colors hover:bg-glass-3 focus-ring",
    tone === "danger" && "text-down",
    selected && "bg-glass-2 font-semibold",
  );
  const content = (
    <>
      {icon ? <Icon name={icon} size={18} /> : null}
      {children}
    </>
  );
  return href ? (
    <Link role="menuitem" href={href} className={className} onClick={onSelect}>
      {content}
    </Link>
  ) : (
    <button type="button" role={selected === undefined ? "menuitem" : "menuitemradio"} aria-checked={selected} className={className} onClick={onSelect}>
      {content}
    </button>
  );
}
