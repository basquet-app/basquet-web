import type { IconName } from "./icons";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** In the phone tab bar; Portfolio lives in the Menu on phones instead. */
  mobile?: boolean;
  /** Only for signed-in people (a guest has no portfolio). */
  signedIn?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: "home", mobile: true },
  { href: "/baskets", label: "Baskets", icon: "basket", mobile: true },
  { href: "/feed", label: "Feed", icon: "users", mobile: true },
  { href: "/ask", label: "Ask", icon: "sparkle", mobile: true },
  { href: "/portfolio", label: "Portfolio", icon: "pie", signedIn: true },
  // Leaderboard is hidden for now; its page stays at /leaderboard.
];

// The phone tab bar.
export const MOBILE_TABS = NAV_ITEMS.filter((item) => item.mobile);

export const SITE_LINKS = ["Baskets", "How it works", "Gifting"];
