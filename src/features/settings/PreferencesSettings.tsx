"use client";

import { useState } from "react";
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
  const [theme, setTheme] = useState("Dark");
  return (
    <SettingsSection title="Preferences" description="How Basquet looks for you.">
      <ul className="flex flex-col">
        <SettingsRow icon="sliders" title="Appearance" end={<SegmentedControl label="Appearance" options={THEMES} value={theme} onChange={setTheme} block iconOnly />} />
        <SettingsRow icon="lock" title="Hide balances" detail="Show asterisks until you tap the eye" end={<Switch label="Hide balances" checked={hidden} onChange={toggle} />} />
      </ul>
    </SettingsSection>
  );
}
