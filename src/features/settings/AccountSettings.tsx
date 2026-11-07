"use client";

import { useState, type FormEvent } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/TextField";
import { useToast } from "@/components/toasts/useToast";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";
import { AccountLinks } from "./AccountLinks";
import { SettingsSection } from "./SettingsSection";

type AccountSettingsProps = {
  me: Person;
  email: string;
  wallet: string;
};

export function AccountSettings({ me, email, wallet }: AccountSettingsProps) {
  const [saved, setSaved] = useState({ name: me.name, email });
  const [name, setName] = useState(me.name);
  const [address, setAddress] = useState(email);
  const toast = useToast();
  const dirty = name !== saved.name || address !== saved.email;

  function save(event: FormEvent) {
    event.preventDefault();
    setSaved({ name, email: address });
    toast({ kind: "ok", title: "Profile saved" });
  }

  return (
    <div className="flex flex-col gap-12">
      <SettingsSection title="Account" description="How you show up on Basquet.">
        <form onSubmit={save} className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className="relative flex-none">
              <Avatar name={me.name} size="xl" />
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
            <TextField label="Email" type="email" value={address} onChange={(e) => setAddress(e.target.value)} hint="We send sign-in codes here." />
          </div>
          <div className="flex items-center justify-end gap-2">
            {dirty ? (
              <Button variant="ghost" size="sm" onClick={() => { setName(saved.name); setAddress(saved.email); }}>
                Cancel
              </Button>
            ) : null}
            <Button type="submit" size="sm" disabled={!dirty || !name.trim()}>
              Save changes
            </Button>
          </div>
        </form>
      </SettingsSection>
      <AccountLinks handle={me.handle} wallet={wallet} />
    </div>
  );
}
