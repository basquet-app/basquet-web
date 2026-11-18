import type { IconName } from "./icons";

export type AdminSection = "money" | "reports" | "people" | "errors" | "usage" | "system";

// The admin sidebar: an overview, then one page per part of the app.
export const ADMIN_NAV: { href: string; label: string; icon: IconName }[] = [
  { href: "/admin", label: "Overview", icon: "pie" },
  { href: "/admin/money", label: "Money and orders", icon: "wallet" },
  { href: "/admin/reports", label: "Reports", icon: "shield" },
  { href: "/admin/people", label: "People", icon: "users" },
  { href: "/admin/errors", label: "Errors", icon: "alert" },
  { href: "/admin/timeline", label: "Timeline", icon: "search" },
  { href: "/admin/usage", label: "Usage", icon: "trend-up" },
  { href: "/admin/system", label: "System", icon: "wrench" },
];

export const ADMIN_SECTIONS: AdminSection[] = ["money", "reports", "people", "errors", "usage", "system"];
export const adminTitle = (href: string) => ADMIN_NAV.find((n) => n.href === href)?.label ?? "Admin";
