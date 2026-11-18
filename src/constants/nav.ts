import type { IconName } from "./icons";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** Only for signed-in people (a guest has no portfolio or notifications). */
  signedIn?: boolean;
  /** Desktop sidebar only; phones have it in the header instead (Ask, like the app). */
  desktop?: boolean;
};

// The same tabs as the app, in its order, plus Ask in the desktop sidebar (on phones it's a header button, like the app).
// Leaderboard is hidden for now (its page stays at /leaderboard).
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/baskets", label: "Baskets", icon: "basket" },
  { href: "/portfolio", label: "Portfolio", icon: "pie", signedIn: true },
  { href: "/feed", label: "Feed", icon: "users" },
  { href: "/ask", label: "Ask", icon: "sparkle", signedIn: true, desktop: true },
  { href: "/notifications", label: "Notifications", icon: "bell", signedIn: true },
];

// The phone tab bar: the app's five tabs.
export const MOBILE_TABS = NAV_ITEMS.filter((item) => !item.desktop);

export const SITE_LINKS = ["Baskets", "How it works", "Gifting"];
