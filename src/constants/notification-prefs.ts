import type { IconName } from "@/constants/icons";

// The one alert the backend stores; shared by Settings and the Notifications side column.
export const PRICE_ALERTS = {
  icon: "trend-up" as IconName,
  title: "Big price moves",
  detail: "When a basket you own moves 3% in a day",
  /** One-line version for the Notifications side column. */
  short: "Your baskets moving 3% in a day",
};
