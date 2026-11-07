import { SUPPORT_EMAIL } from "@/constants/copy";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export function HelpSettings() {
  return (
    <SettingsSection title="Help" description="Questions, feedback or something broken.">
      <ul className="flex flex-col">
        <SettingsRow icon="mail" title="Contact support" detail={SUPPORT_EMAIL} href={`mailto:${SUPPORT_EMAIL}`} />
        <SettingsRow icon="zap" title="App version" detail="1.0.0 · Base mainnet" />
      </ul>
    </SettingsSection>
  );
}
