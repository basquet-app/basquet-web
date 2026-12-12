"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useIsActive } from "@/hooks/useIsActive";
import { cn } from "@/lib/cn";

type SidebarLinkProps = {
  href: string;
  children: ReactNode;
  /** Only the page itself, not pages under it: for a section's overview link. */
  exact?: boolean;
};

export function SidebarLink({ href, children, exact }: SidebarLinkProps) {
  const active = useIsActive(href, exact);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-11.5 items-center gap-3.5 rounded-sm px-4 text-body transition-colors duration-150 focus-ring",
        active ? "sidebar-selected font-semibold text-ink" : "font-medium text-ink-2 hover:bg-glass-2 hover:text-ink active:bg-glass-3",
      )}
    >
      {children}
    </Link>
  );
}
