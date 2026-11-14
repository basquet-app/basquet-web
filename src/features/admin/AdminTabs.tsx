"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV } from "@/constants/admin-sections";
import { cn } from "@/lib/cn";

// The admin pages as a scrolling row of pills on phones, where there's no sidebar.
export function AdminTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
      <Link href="/" className="flex h-9 flex-none items-center rounded-full px-4 text-small font-medium text-ink-2 shadow-hairline focus-ring">
        App
      </Link>
      {ADMIN_NAV.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn("flex h-9 flex-none items-center rounded-full px-4 text-small font-medium focus-ring", active ? "bg-lime text-on-lime" : "bg-glass-2 text-ink-2 hover:text-ink")}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
