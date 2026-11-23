import type { IconName } from "@/constants/icons";

export type NotificationPref = {
  /** The backend's name for it: a notification kind, or "alerts" for price moves (its own older setting). */
  key: string;
  icon: IconName;
  title: string;
  detail: string;
  /** One-line version for the Notifications side column. */
  short: string;
};

// What people can be told about, like the app's list; shared by Settings and the Notifications side column.
export const NOTIFICATION_PREFS: NotificationPref[] = [
  { key: "alerts", icon: "trend-up", title: "Big price moves", detail: "When a basket you own moves 3% in a day", short: "Your baskets moving 3% in a day" },
  { key: "drift", icon: "swap", title: "Off target", detail: "When a basket you own drifts 5% or more from its weights", short: "Your baskets drifting off target" },
  { key: "gifts", icon: "gift", title: "Gifts", detail: "When you get a gift, or one you sent is claimed or returned", short: "Gifts in, claimed or returned" },
  { key: "recurring", icon: "repeat", title: "Recurring buys", detail: "Each time a scheduled buy goes through", short: "Each scheduled buy" },
  { key: "social", icon: "users", title: "Followers and reactions", detail: "When someone follows you, copies your basket or reacts to your post", short: "Follows, copies and reactions" },
];

// The master switch, saved as notifications.all: off, nothing reaches your phone and notices only show in Notifications.
export const ALL_PUSH = { key: "all", icon: "bell", title: "Push notifications", on: "Orders, gifts and big moves, as you choose below", off: "Off. Notices still show in Notifications." } as const;
