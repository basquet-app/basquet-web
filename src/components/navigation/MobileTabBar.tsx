"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { MOBILE_TABS, type NavItem } from "@/constants/nav";
import { usePathname } from "next/navigation";
import { useIsActive } from "@/hooks/useIsActive";
import { useSignedIn } from "@/hooks/useSignedIn";
import { NavUnread } from "./NavUnread";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/motion";

function Tab({ item }: { item: NavItem }) {
  const active = useIsActive(item.href);
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative grid size-12 flex-none place-items-center rounded-full focus-ring",
        PRESSABLE,
        active ? "bg-lime text-on-lime" : "bg-glass-2 text-ink-2 shadow-hairline hover:bg-glass-3 hover:text-ink",
      )}
    >
      <Icon name={item.icon} size={22} />
      <span className="sr-only">{item.label}</span>
      {item.href === "/notifications" ? <NavUnread /> : null}
    </Link>
  );
}

export function MobileTabBar() {
  const pathname = usePathname();
  const signedIn = useSignedIn();
  const tabs = MOBILE_TABS.filter((t) => signedIn || !t.signedIn);
  if (!tabs.some((t) => t.href === pathname)) return null;
  return (
    <nav aria-label="Main" className="glass-strong glass-rim fixed bottom-tab-bar left-1/2 z-40 flex -translate-x-1/2 gap-1.5 rounded-full p-2 lg:hidden">
      {tabs.map((item) => (
        <Tab key={item.href} item={item} />
      ))}
    </nav>
  );
}
