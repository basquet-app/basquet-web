"use client";

import { PRIVACY_PREFS } from "@/constants/privacy-prefs";
import type { Person } from "@/types/person";
import { BlockedPeople } from "./BlockedPeople";
import { SettingsSection } from "./SettingsSection";
import { ToggleList } from "./ToggleList";

const DEFAULTS = Object.fromEntries(PRIVACY_PREFS.map((i) => [i.key, !!i.on]));

// Shown, but switched off until the backend can store privacy choices, so nothing looks saved when it isn't.
export function PrivacySettings({ blocked }: { blocked: Person[] }) {
  return (
    <SettingsSection title="Privacy" description="Control what other people can see. Coming soon: these can’t be changed yet.">
      <ToggleList items={PRIVACY_PREFS} values={DEFAULTS} onChange={() => undefined} disabled />
      <BlockedPeople people={blocked} />
    </SettingsSection>
  );
}
