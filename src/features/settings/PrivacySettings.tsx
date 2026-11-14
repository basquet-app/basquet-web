"use client";

import { useState } from "react";
import { PRIVACY_PREFS } from "@/constants/privacy-prefs";
import { SettingsSection } from "./SettingsSection";
import { ToggleList } from "./ToggleList";

// Local to this screen until the backend stores privacy choices.
export function PrivacySettings() {
  const [values, setValues] = useState(() => Object.fromEntries(PRIVACY_PREFS.map((i) => [i.key, i.on])));
  return (
    <SettingsSection title="Privacy" description="Control what other people can see.">
      <ToggleList items={PRIVACY_PREFS} values={values} onChange={(key, on) => setValues({ ...values, [key]: on })} />
    </SettingsSection>
  );
}
