"use client";

import { Switch } from "@/components/ui/Switch";
import { PRICE_ALERTS } from "@/constants/notification-prefs";
import { usePriceAlerts } from "@/hooks/usePriceAlerts";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export function NotificationSettings({ alerts }: { alerts: boolean }) {
  const { on, set } = usePriceAlerts(alerts);
  return (
    <SettingsSection title="Notifications" description="Choose what we tell you about.">
      <ul className="flex flex-col">
        <SettingsRow icon={PRICE_ALERTS.icon} title={PRICE_ALERTS.title} detail={PRICE_ALERTS.detail} end={<Switch label={PRICE_ALERTS.title} checked={on} onChange={set} />} />
      </ul>
    </SettingsSection>
  );
}
