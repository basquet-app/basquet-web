import type { ReactNode } from "react";
import { SETTINGS_SECTIONS, type SettingsSectionKey } from "@/constants/settings";
import { viewer } from "@/services/session";
import { listBlocked } from "@/services/social";
import { AccountSettings } from "./AccountSettings";
import { HelpSettings } from "./HelpSettings";
import { NotificationSettings } from "./NotificationSettings";
import { PaymentsSettings } from "./PaymentsSettings";
import { PreferencesSettings } from "./PreferencesSettings";
import { PrivacySettings } from "./PrivacySettings";
import { SecuritySettings } from "./SecuritySettings";
import type { SettingsSectionTab } from "./SettingsTabs";

// Every settings section with its content, for the desktop tabs and the phone single-section screens.
export async function getSettingsSections(): Promise<SettingsSectionTab[]> {
  // The balance comes with the person, so Settings needs no portfolio, recurring or activity read.
  const [me, blocked] = await Promise.all([viewer(), listBlocked()]);
  const content: Record<SettingsSectionKey, ReactNode> = {
    account: <AccountSettings me={me} />,
    notifications: <NotificationSettings prefs={me} />,
    preferences: <PreferencesSettings />,
    privacy: <PrivacySettings blocked={blocked} />,
    payments: <PaymentsSettings balance={me.cash} />,
    security: <SecuritySettings />,
    help: <HelpSettings />,
  };
  return SETTINGS_SECTIONS.map(({ key, label, icon }) => ({ key, label, icon, content: content[key] }));
}
