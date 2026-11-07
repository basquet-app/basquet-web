import type { IconName } from "./icons";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  mobile?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: "home", mobile: true },
  { href: "/baskets", label: "Baskets", icon: "basket", mobile: true },
  { href: "/feed", label: "Feed", icon: "users", mobile: true },
  { href: "/ask", label: "Ask", icon: "sparkle", mobile: true },
  { href: "/portfolio", label: "Portfolio", icon: "pie", mobile: true },
  { href: "/leaderboard", label: "Leaderboard", icon: "trophy" },
  { href: "/gifts", label: "Gifts", icon: "gift" },
];

export const SITE_LINKS = ["Baskets", "How it works", "Gifting", "Leaderboard"];
