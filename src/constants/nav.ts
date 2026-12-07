import type { IconName } from "./icons";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** Only for signed-in people (a guest has no portfolio or notifications). */
  signedIn?: boolean;
  /** Desktop sidebar only; phones have it in the header instead (Ask, like the app). */
  desktop?: boolean;
  /** Phone tab bar only; the desktop top bar has its own button for it (Notifications). */
  mobile?: boolean;
};

// The same tabs as the app, in its order, plus Ask and Gifts in the desktop sidebar. Notifications is a phone tab only:
// on desktop the bell in the top bar opens it.
// Leaderboard is hidden for now (its page stays at /leaderboard).
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/baskets", label: "Baskets", icon: "basket" },
  { href: "/portfolio", label: "Portfolio", icon: "pie", signedIn: true },
  { href: "/feed", label: "Feed", icon: "users" },
  { href: "/ask", label: "Ask", icon: "sparkle", signedIn: true, desktop: true },
  { href: "/gifts", label: "Gifts", icon: "gift", signedIn: true, desktop: true },
  { href: "/notifications", label: "Notifications", icon: "bell", signedIn: true, mobile: true },
];

// The desktop sidebar.
export const SIDEBAR_ITEMS = NAV_ITEMS.filter((item) => !item.mobile);

// The phone tab bar: the app's five tabs.
export const MOBILE_TABS = NAV_ITEMS.filter((item) => !item.desktop);

export const SITE_LINKS = ["Baskets", "How it works", "Gifting"];
