"use client";

import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/TextField";
import { AUTH_CARD } from "./auth-card";
import { CodeStep } from "./CodeStep";
import { useEmailSignIn } from "./useEmailSignIn";

export function SignInCard() {
  const signIn = useEmailSignIn();
  const { flow } = signIn;

  if (flow.is("code") || flow.is("checking")) return <CodeStep signIn={signIn} />;

  function submit(event: FormEvent) {
    event.preventDefault();
    signIn.send();
  }

  return (
    <form onSubmit={submit} noValidate className={AUTH_CARD}>
      <h1 className="text-display">Sign in to Basquet</h1>
      <p className="-mt-1.5 text-lead text-ink-2">Use your email. We’ll send a 6-digit code, no password needed.</p>
      <TextField label="Email" type="email" autoComplete="email" value={signIn.email} error={signIn.error} onChange={(e) => signIn.setEmail(e.target.value)} />
      <Button type="submit" size="lg" block loading={flow.is("sending")}>Send code</Button>
      <p className="mt-1 text-center text-caption text-ink-2">By continuing you agree to the Terms and Privacy Policy.</p>
    </form>
  );
}
