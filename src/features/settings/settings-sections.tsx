import type { ReactNode } from "react";
import { SETTINGS_SECTIONS, type SettingsSectionKey } from "@/constants/settings";
import { getPortfolio } from "@/services/portfolio";
import { getAccountEmail, getCurrentUser, getWalletAddress } from "@/services/session";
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
  const [me, email, wallet, portfolio] = await Promise.all([getCurrentUser(), getAccountEmail(), getWalletAddress(), getPortfolio()]);
  const content: Record<SettingsSectionKey, ReactNode> = {
    account: <AccountSettings me={me} email={email} wallet={wallet} />,
    notifications: <NotificationSettings />,
    preferences: <PreferencesSettings />,
    privacy: <PrivacySettings />,
    payments: <PaymentsSettings balance={portfolio.balance} />,
    security: <SecuritySettings />,
    help: <HelpSettings />,
  };
  return SETTINGS_SECTIONS.map(({ key, label, icon }) => ({ key, label, icon, content: content[key] }));
}
