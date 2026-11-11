"use client";

import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { useNotificationPrefs } from "@/hooks/useNotificationPrefs";
import { SettingsSection } from "./SettingsSection";
import { ToggleList } from "./ToggleList";

export function NotificationSettings({ alerts }: { alerts: boolean }) {
  const { values, set } = useNotificationPrefs(alerts);
  return (
    <SettingsSection title="Notifications" description="Choose what we tell you about.">
      <ToggleList items={NOTIFICATION_PREFS} values={values} onChange={set} />
    </SettingsSection>
  );
}
