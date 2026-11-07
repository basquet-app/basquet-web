import { SettingsSection } from "./SettingsSection";
import { ToggleList, type ToggleItem } from "./ToggleList";

const PREFERENCES: ToggleItem[] = [
  { key: "gifts", icon: "gift", title: "Gifts", detail: "When a gift is claimed or comes back to you", on: true },
  { key: "buys", icon: "repeat", title: "Recurring buys", detail: "Each time a scheduled buy goes through", on: true },
  { key: "moves", icon: "trend-up", title: "Big price moves", detail: "When a basket you own moves 3% in a day", on: true },
  { key: "social", icon: "users", title: "Copies and followers", detail: "When someone copies your basket or follows you", on: true },
];

export function NotificationSettings() {
  return (
    <SettingsSection title="Notifications" description="Choose what we tell you about.">
      <ToggleList items={PREFERENCES} />
    </SettingsSection>
  );
}
