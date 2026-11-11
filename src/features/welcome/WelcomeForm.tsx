"use client";

import type { FormEvent } from "react";
import { SelectField } from "@/components/forms/SelectField";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { COUNTRIES } from "@/constants/countries";
import { AUTH_CARD } from "@/features/auth/auth-card";
import { NotEligible } from "./NotEligible";
import { useWelcome } from "./useWelcome";

type WelcomeFormProps = { name: string; needsProfile: boolean };

export function WelcomeForm({ name, needsProfile }: WelcomeFormProps) {
  const welcome = useWelcome({ name, needsProfile });
  if (welcome.blocked) return <NotEligible onContinue={welcome.enter} />;

  function submit(event: FormEvent) {
    event.preventDefault();
    welcome.submit();
  }

  return (
    <form onSubmit={submit} noValidate className={AUTH_CARD}>
      <h1 className="text-display">{needsProfile ? "Welcome to Basquet" : "One more thing"}</h1>
      <p className="-mt-1.5 text-lead text-ink-2">{needsProfile ? "Pick how people see you, and tell us where you live." : "Tell us where you live before you buy or gift."}</p>
      {needsProfile ? (
        <>
          <TextField label="Name" autoComplete="name" value={welcome.name} onChange={(e) => welcome.setName(e.target.value)} />
          <TextField label="Handle" prefix="@" autoCapitalize="none" value={welcome.handle} error={welcome.errors.handle} hint="3 to 20 letters, numbers or underscores" onChange={(e) => welcome.setHandle(e.target.value)} />
        </>
      ) : null}
      <SelectField label="Country you live in" placeholder="Choose a country" options={COUNTRIES} value={welcome.country} required onChange={(e) => welcome.setCountry(e.target.value)} />
      <div className="flex items-center justify-between gap-3 pt-1">
        <span>
          <span className="block text-control font-semibold">I’m not a US person</span>
          <span className="block text-small text-ink-2">Not a US citizen, resident or taxpayer</span>
        </span>
        <Switch label="I’m not a US person" checked={welcome.notUs} onChange={welcome.setNotUs} />
      </div>
      {welcome.errors.form ? <p className="text-caption text-down">{welcome.errors.form}</p> : null}
      <Button type="submit" size="lg" block disabled={!welcome.ready} loading={welcome.saving}>Continue</Button>
    </form>
  );
}
