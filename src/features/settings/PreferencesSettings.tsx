"use client";

import { Switch } from "@/components/ui/Switch";
import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export function PreferencesSettings() {
  const { hidden, toggle } = useBalanceVisibility();
  return (
    <SettingsSection title="Preferences" description="How Basquet looks for you.">
      <ul className="flex flex-col">
        <SettingsRow icon="lock" title="Hide balances" detail="Show asterisks until you tap the eye" end={<Switch label="Hide balances" checked={hidden} onChange={toggle} />} />
      </ul>
    </SettingsSection>
  );
}
