import type { ToggleItem } from "@/features/settings/ToggleList";

// The Privacy switches, read by Settings and its loading skeleton.
export const PRIVACY_PREFS: ToggleItem[] = [
  { key: "profile", icon: "users", title: "Public profile", detail: "People can find you by your X handle", on: true },
  { key: "rank", icon: "trophy", title: "Show me on the leaderboard", detail: "Your rank and basket return appear in rankings", on: true },
  { key: "copies", icon: "copy", title: "Let others copy my baskets", detail: "Anyone can start their own basket from yours", on: true },
];
