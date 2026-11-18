"use client";

import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { useNotificationPrefs, type NotificationSettingsOf } from "@/hooks/useNotificationPrefs";
import { SettingsSection } from "./SettingsSection";
import { ToggleList } from "./ToggleList";

export function NotificationSettings({ prefs }: { prefs: NotificationSettingsOf }) {
  const { values, set } = useNotificationPrefs(prefs);
  return (
    <SettingsSection title="Push notifications" description="Choose what reaches your phone. Everything still shows in Notifications.">
      <ToggleList items={NOTIFICATION_PREFS} values={values} onChange={set} />
    </SettingsSection>
  );
}
