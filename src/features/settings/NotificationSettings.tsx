import { SettingsSection } from "./SettingsSection";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { ToggleList } from "./ToggleList";

export function NotificationSettings() {
  return (
    <SettingsSection title="Notifications" description="Choose what we tell you about.">
      <ToggleList items={NOTIFICATION_PREFS} />
    </SettingsSection>
  );
}
