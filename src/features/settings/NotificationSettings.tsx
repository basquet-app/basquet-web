"use client";

import { ALL_PUSH, NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { useNotificationPrefs, type NotificationSettingsOf } from "@/hooks/useNotificationPrefs";
import { SettingsSection } from "./SettingsSection";
import { ToggleList } from "./ToggleList";

// The master switch first (saved to your account, so it holds on every phone), then each kind of notice.
export function NotificationSettings({ prefs }: { prefs: NotificationSettingsOf }) {
  const { values, set } = useNotificationPrefs(prefs);
  const master = { key: ALL_PUSH.key, icon: ALL_PUSH.icon, title: ALL_PUSH.title, detail: values[ALL_PUSH.key] ? ALL_PUSH.on : ALL_PUSH.off };
  return (
    <SettingsSection title="Push notifications" description="Choose what reaches your phone. Everything still shows in Notifications.">
      <ToggleList items={[master, ...NOTIFICATION_PREFS]} values={values} onChange={set} />
    </SettingsSection>
  );
}
