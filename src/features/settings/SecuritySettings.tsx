import { DeleteAccountRow } from "./DeleteAccountRow";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export function SecuritySettings() {
  return (
    <SettingsSection title="Security" description="Where you’re signed in, and deleting your account.">
      <ul className="flex flex-col">
        <SettingsRow icon="shield" title="This device" detail="Signed in with an email code" />
        <DeleteAccountRow />
      </ul>
    </SettingsSection>
  );
}
