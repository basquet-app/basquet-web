import { SUPPORT_EMAIL } from "@/constants/copy";
import { PRIVACY_URL, TERMS_URL } from "@/constants/env";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export function HelpSettings() {
  return (
    <SettingsSection title="Help" description="Questions, feedback or something not working.">
      <ul className="flex flex-col">
        <SettingsRow icon="mail" title="Contact support" detail={SUPPORT_EMAIL} href={`mailto:${SUPPORT_EMAIL}`} />
        <SettingsRow icon="lock" title="Privacy policy" detail="What we collect and why" href={PRIVACY_URL} />
        <SettingsRow icon="shield" title="Terms" detail="The rules for using Basquet" href={TERMS_URL} />
        <SettingsRow icon="zap" title="App version" detail="1.0.0 · Base mainnet" />
      </ul>
    </SettingsSection>
  );
}
