import type { IconName } from "./icons";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** In the phone tab bar; Portfolio lives in the Menu on phones instead. */
  mobile?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: "home", mobile: true },
  { href: "/baskets", label: "Baskets", icon: "basket", mobile: true },
  { href: "/feed", label: "Feed", icon: "users", mobile: true },
  { href: "/ask", label: "Ask", icon: "sparkle", mobile: true },
  { href: "/portfolio", label: "Portfolio", icon: "pie" },
  { href: "/leaderboard", label: "Leaderboard", icon: "trophy", mobile: true },
  { href: "/gifts", label: "Gifts", icon: "gift" },
];

// The phone tab bar, and the pages that get the shared phone header.
export const MOBILE_TABS = NAV_ITEMS.filter((item) => item.mobile);

export const SITE_LINKS = ["Baskets", "How it works", "Gifting", "Leaderboard"];
