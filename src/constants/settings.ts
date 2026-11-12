import type { IconName } from "./icons";

export type SettingsSectionKey = "account" | "notifications" | "preferences" | "payments" | "security" | "help";

export type SettingsSectionMeta = {
  key: SettingsSectionKey;
  label: string;
  icon: IconName;
  /** One line under the row in the phone Menu. */
  detail: string;
};

// The settings sections, in order: the desktop tabs and the phone Menu rows both read this.
export const SETTINGS_SECTIONS: SettingsSectionMeta[] = [
  { key: "account", label: "Account", icon: "users", detail: "Name, email, X and wallet" },
  { key: "notifications", label: "Notifications", icon: "bell", detail: "What we tell you about" },
  { key: "preferences", label: "Preferences", icon: "sliders", detail: "Hidden balances" },
  { key: "payments", label: "Payments", icon: "card", detail: "Balance and adding funds" },
  { key: "security", label: "Security", icon: "shield", detail: "Where you’re signed in" },
  { key: "help", label: "Help", icon: "help", detail: "Support, privacy and terms" },
];

export function findSettingsSection(key: string) {
  return SETTINGS_SECTIONS.find((s) => s.key === key);
}
