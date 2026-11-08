"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { NotificationsMenu } from "@/components/notifications/NotificationsMenu";
import { MOBILE_TABS } from "@/constants/nav";
import type { Person } from "@/types/person";
import { AppBar } from "./AppBar";
import { SearchButton } from "./SearchButton";

// Phone header on every tab page: logo, search, notifications and the avatar that opens the Menu.
export function MainAppBar({ me }: { me: Person }) {
  const pathname = usePathname();
  if (!MOBILE_TABS.some((t) => t.href === pathname)) return null;
  return (
    <AppBar
      // Baskets has its own sticky filter row right below, so only that row fades.
      flush={pathname === "/baskets"}
      left={
        <Link href="/" aria-label="Home" className="rounded-sm focus-ring">
          <Logo size="md" />
        </Link>
      }
      right={
        <div className="flex items-center gap-2">
          {/* Same 36px as the avatar. */}
          <SearchButton size="sm" />
          <NotificationsMenu size="sm" />
          <Link href="/menu" aria-label="Menu" className="rounded-full focus-ring">
            <Avatar name={me.name} />
          </Link>
        </div>
      }
    />
  );
}
