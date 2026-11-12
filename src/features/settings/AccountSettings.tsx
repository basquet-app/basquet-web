"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/TextField";
import { useToast } from "@/components/toasts/useToast";
import { useAuth } from "@/hooks/useAuth";
import { atHandle } from "@/lib/identity";
import type { Me } from "@/types/person";
import { AccountLinks } from "./AccountLinks";
import { SettingsSection } from "./SettingsSection";
import { HANDLE_HINT, useProfileForm } from "./useProfileForm";

type AccountSettingsProps = {
  me: Me;
};

export function AccountSettings({ me }: AccountSettingsProps) {
  const { email } = useAuth();
  const profile = useProfileForm({ name: me.name, handle: me.handle });
  const { name, setName, dirty } = profile;
  const toast = useToast();

  return (
    <div className="flex flex-col gap-12">
      <SettingsSection title="Account" description="How you show up on Basquet.">
        <form onSubmit={profile.save} className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className="relative flex-none">
              <Avatar name={me.name} src={me.avatar} size="xl" />
              <Button
                size="sm"
                icon="pencil"
                aria-label="Change photo"
                onClick={() => toast({ kind: "ok", title: "Photo picker is coming soon" })}
                className="absolute -right-1 -bottom-1 size-7 ring-2 ring-canvas"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-lead font-semibold">{name || me.name}</div>
              <div className="text-small text-ink-2">{atHandle(me.handle)}</div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Display name" value={name} onChange={(e) => setName(e.target.value)} />
            <TextField label="Username" prefix="@" autoCapitalize="none" autoComplete="off" spellCheck={false} value={profile.handle} error={profile.handleError} hint={HANDLE_HINT} onChange={(e) => profile.setHandle(e.target.value)} />
            <TextField label="Email" type="email" value={email} readOnly hint="We send sign-in codes here." />
          </div>
          <div className="flex items-center justify-end gap-2">
            {dirty ? (
              <Button variant="ghost" size="sm" onClick={profile.cancel}>
                Cancel
              </Button>
            ) : null}
            <Button type="submit" size="sm" disabled={!dirty || !profile.valid} loading={profile.saving}>
              Save changes
            </Button>
          </div>
        </form>
      </SettingsSection>
      <AccountLinks xHandle={me.xHandle} wallet={me.walletAddress} />
    </div>
  );
}
