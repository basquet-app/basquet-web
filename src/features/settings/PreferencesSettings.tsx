"use client";

import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Switch } from "@/components/ui/Switch";
import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

const THEMES = [
  { value: "System", label: "System", icon: "monitor" as const },
  { value: "Dark", label: "Dark", icon: "moon" as const },
  { value: "Light", label: "Light", icon: "sun" as const },
];

export function PreferencesSettings() {
  const { hidden, toggle } = useBalanceVisibility();
  return (
    <SettingsSection title="Preferences" description="How Basquet looks for you.">
      <ul className="flex flex-col">
        {/* Basquet is dark only for now; the picker shows what's coming without pretending to switch. */}
        <SettingsRow icon="sliders" title="Appearance" detail="Light mode coming soon" end={<SegmentedControl label="Appearance" options={THEMES} value="Dark" block iconOnly disabled />} />
        <SettingsRow icon="lock" title="Hide balances" detail="Show asterisks until you tap the eye" end={<Switch label="Hide balances" checked={hidden} onChange={toggle} />} />
      </ul>
    </SettingsSection>
  );
}
