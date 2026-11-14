"use client";

import { usePathname } from "next/navigation";

export function useIsActive(href: string, exact = href === "/") {
  const pathname = usePathname();
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
