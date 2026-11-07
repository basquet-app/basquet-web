import { ToastButton } from "@/components/toasts/ToastButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export function SecuritySettings() {
  return (
    <SettingsSection title="Security" description="Where you're signed in.">
      <ul className="flex flex-col">
        <SettingsRow
          icon="shield"
          title="This device"
          detail="Signed in with an email code"
          end={
            <ToastButton variant="tertiary" size="sm" toast={{ kind: "ok", title: "Signed out on all other devices" }}>
              Sign out others
            </ToastButton>
          }
        />
        <SettingsRow
          icon="alert"
          danger
          title="Delete account"
          detail="Sell everything, withdraw, then remove your profile"
          end={
            <ToastButton variant="ghost" size="sm" className="text-down" toast={{ kind: "ok", title: "We emailed you a link to confirm" }}>
              Delete
            </ToastButton>
          }
        />
      </ul>
      <ButtonLink href="/sign-in" variant="ghost" icon="log-out" className="self-start text-down lg:hidden">
        Sign out
      </ButtonLink>
    </SettingsSection>
  );
}
