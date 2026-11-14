import { SUPPORT_EMAIL } from "@/constants/copy";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { PRIVACY_PREFS } from "@/constants/privacy-prefs";
import type { SettingsSectionKey } from "@/constants/settings";

/** What sits at a row's end: a switch, tag, the appearance picker, a chevron, or a small button with this label. */
export type SkeletonRowEnd = "switch" | "tag" | "appearance" | "chevron" | (string & {});
export type SkeletonRow = { detail?: string; end?: SkeletonRowEnd };

// Each section's rows as its screen shows them, so detail lines wrap and ends take room the same way while it loads.
export const SECTION_ROWS: Record<Exclude<SettingsSectionKey, "account">, SkeletonRow[]> = {
  notifications: NOTIFICATION_PREFS.map((p) => ({ detail: p.detail, end: "switch" })),
  preferences: [{ end: "appearance" }, { detail: "Show asterisks until you tap the eye", end: "switch" }],
  privacy: PRIVACY_PREFS.map((p) => ({ detail: p.detail, end: "switch" })),
  payments: [
    { detail: "$0.00 available", end: "tag" },
    { detail: "Send USDC on Base from any wallet or exchange", end: "Deposit" },
    { detail: "Send USDC to a wallet or exchange on Base", end: "Withdraw" },
  ],
  security: [{ detail: "Signed in with an email code" }, { detail: "Remove your profile, posts and follows", end: "Delete" }],
  help: [
    { detail: SUPPORT_EMAIL, end: "chevron" },
    { detail: "What we collect and why", end: "chevron" },
    { detail: "The rules for using Basquet", end: "chevron" },
    { detail: "1.0.0 · Base mainnet" },
  ],
};
