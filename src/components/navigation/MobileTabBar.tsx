"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { NAV_ITEMS, type NavItem } from "@/constants/nav";
import { usePathname } from "next/navigation";
import { useIsActive } from "@/hooks/useIsActive";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/motion";

function Tab({ item }: { item: NavItem }) {
  const active = useIsActive(item.href);
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "grid size-12 flex-none place-items-center rounded-full focus-ring",
        PRESSABLE,
        active ? "bg-lime text-on-lime" : "bg-glass-2 text-ink-2 shadow-hairline hover:bg-glass-3 hover:text-ink",
      )}
    >
      <Icon name={item.icon} size={22} />
      <span className="sr-only">{item.label}</span>
    </Link>
  );
}

const TABS = NAV_ITEMS.filter((item) => item.mobile);

export function MobileTabBar() {
  const pathname = usePathname();
  if (!TABS.some((t) => t.href === pathname)) return null;
  return (
    <nav aria-label="Main" className="glass-strong glass-rim fixed bottom-tab-bar left-1/2 z-40 flex -translate-x-1/2 gap-1.5 rounded-full p-2 lg:hidden">
      {TABS.map((item) => (
        <Tab key={item.href} item={item} />
      ))}
    </nav>
  );
}
