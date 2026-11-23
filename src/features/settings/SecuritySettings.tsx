"use client";

import { SIGN_IN_DETAIL } from "@/features/auth/sign-in-method-copy";
import { useAuth } from "@/hooks/useAuth";
import { DeleteAccountRow } from "./DeleteAccountRow";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export function SecuritySettings() {
  const { method } = useAuth();
  return (
    <SettingsSection title="Security" description="Where you’re signed in, and deleting your account.">
      <ul className="flex flex-col">
        <SettingsRow icon="shield" title="This device" detail={SIGN_IN_DETAIL[method]} />
        <DeleteAccountRow />
      </ul>
    </SettingsSection>
  );
}
