import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { AccountSettings } from "@/features/settings/AccountSettings";
import { HelpSettings } from "@/features/settings/HelpSettings";
import { NotificationSettings } from "@/features/settings/NotificationSettings";
import { PaymentsSettings } from "@/features/settings/PaymentsSettings";
import { PreferencesSettings } from "@/features/settings/PreferencesSettings";
import { PrivacySettings } from "@/features/settings/PrivacySettings";
import { SecuritySettings } from "@/features/settings/SecuritySettings";
import { SettingsTabs } from "@/features/settings/SettingsTabs";
import { getPortfolio } from "@/services/portfolio";
import { getAccountEmail, getCurrentUser, getWalletAddress } from "@/services/session";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const [me, email, wallet, portfolio] = await Promise.all([getCurrentUser(), getAccountEmail(), getWalletAddress(), getPortfolio()]);
  return (
    <>
      <TopBar title="Settings" />
      <AppBar left={<BackButton href="/" />} title="Settings" />
      <div className="w-full max-w-240">
        <SettingsTabs
          sections={[
            { key: "account", label: "Account", icon: "users", content: <AccountSettings me={me} email={email} wallet={wallet} /> },
            { key: "notifications", label: "Notifications", icon: "bell", content: <NotificationSettings /> },
            { key: "preferences", label: "Preferences", icon: "sliders", content: <PreferencesSettings /> },
            { key: "privacy", label: "Privacy", icon: "lock", content: <PrivacySettings /> },
            { key: "payments", label: "Payments", icon: "card", content: <PaymentsSettings balance={portfolio.balance} /> },
            { key: "security", label: "Security", icon: "shield", content: <SecuritySettings /> },
            { key: "help", label: "Help", icon: "help", content: <HelpSettings /> },
          ]}
        />
      </div>
    </>
  );
}
