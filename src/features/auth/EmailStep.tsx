"use client";

import type { FormEvent, ReactNode } from "react";
import { LogoMark } from "@/components/brand/LogoMark";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { AUTH_BARE, AUTH_CARD } from "./auth-card";
import { LegalLine } from "./LegalLine";
import { OAuthButtons } from "./OAuthButtons";

type EmailStepProps = {
  email: string;
  onEmail: (email: string) => void;
  onSubmit: () => void;
  error?: string;
  sending?: boolean;
  disabled?: boolean;
  /** A quiet line inside the card, e.g. when sign-in isn't set up on this machine. */
  note?: ReactNode;
  /** No card of its own: for the sign-in modal. */
  bare?: boolean;
  /** Where Apple or Google sign-in lands, when not this page's ?next=. */
  next?: string;
};

export function EmailStep({ email, onEmail, onSubmit, error, sending, disabled, note, bare, next }: EmailStepProps) {
  function submit(event: FormEvent) {
    event.preventDefault();
    onSubmit();
  }
  return (
    <form onSubmit={submit} noValidate className={bare ? AUTH_BARE : AUTH_CARD}>
      <LogoMark className="size-11" />
      <div className="flex flex-col gap-1.5">
        <h1 className="text-display">Sign in to Basquet</h1>
        <p className="text-lead text-ink-2">Use Apple, Google or your email. No password needed.</p>
      </div>
      <OAuthButtons next={next} disabled={disabled} />
      <TextField label="Email" type="email" placeholder="you@email.com" autoComplete="email" value={email} error={error} disabled={disabled} onChange={(e) => onEmail(e.target.value)} />
      <Button type="submit" size="lg" block loading={sending} disabled={disabled}>Continue</Button>
      {note ? <p className="rounded-sm bg-glass-2 px-3.5 py-3 text-caption text-ink-2">{note}</p> : null}
      <LegalLine />
    </form>
  );
}
