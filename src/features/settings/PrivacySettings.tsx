"use client";

import { useState } from "react";
import { SettingsSection } from "./SettingsSection";
import { ToggleList, type ToggleItem } from "./ToggleList";

const PRIVACY: ToggleItem[] = [
  { key: "profile", icon: "users", title: "Public profile", detail: "People can find you by your X handle", on: true },
  { key: "rank", icon: "trophy", title: "Show me on the leaderboard", detail: "Your rank and basket return appear in rankings", on: true },
  { key: "copies", icon: "copy", title: "Let others copy my baskets", detail: "Anyone can start their own basket from yours", on: true },
];

// Local to this screen until the backend stores privacy choices.
export function PrivacySettings() {
  const [values, setValues] = useState(() => Object.fromEntries(PRIVACY.map((i) => [i.key, i.on])));
  return (
    <SettingsSection title="Privacy" description="Control what other people can see.">
      <ToggleList items={PRIVACY} values={values} onChange={(key, on) => setValues({ ...values, [key]: on })} />
    </SettingsSection>
  );
}
