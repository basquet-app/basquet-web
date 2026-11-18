import type { IconName } from "./icons";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** Only for signed-in people (a guest has no portfolio or notifications). */
  signedIn?: boolean;
};

// The same tabs as the app, in its order; Ask is a button in the header, like the app. Leaderboard is hidden for now
// (its page stays at /leaderboard).
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/baskets", label: "Baskets", icon: "basket" },
  { href: "/portfolio", label: "Portfolio", icon: "pie", signedIn: true },
  { href: "/feed", label: "Feed", icon: "users" },
  { href: "/notifications", label: "Notifications", icon: "bell", signedIn: true },
];

// The phone tab bar shows the same tabs.
export const MOBILE_TABS = NAV_ITEMS;

export const SITE_LINKS = ["Baskets", "How it works", "Gifting"];
