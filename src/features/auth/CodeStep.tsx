"use client";

import type { FormEvent } from "react";
import { LogoMark } from "@/components/brand/LogoMark";
import { Button } from "@/components/ui/Button";
import { TextButton } from "@/components/ui/TextButton";
import { TextField } from "@/components/forms/TextField";
import { AUTH_BARE, AUTH_CARD } from "./auth-card";
import { ResendCode } from "./ResendCode";
import type { useEmailSignIn } from "./useEmailSignIn";

type CodeStepProps = { signIn: ReturnType<typeof useEmailSignIn>; bare?: boolean };

// The second step: the code from the email, or back to change the address.
export function CodeStep({ signIn, bare }: CodeStepProps) {
  function submit(event: FormEvent) {
    event.preventDefault();
    signIn.verify();
  }
  return (
    <form onSubmit={submit} noValidate className={bare ? AUTH_BARE : AUTH_CARD}>
      <LogoMark className="size-11" />
      <div className="flex flex-col gap-1.5">
        <h1 className="text-display">Check your email</h1>
        <p className="text-lead text-ink-2">We sent a 6-digit code to {signIn.email}. It expires in 10 minutes.</p>
      </div>
      <TextField label="Code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} autoFocus value={signIn.code} error={signIn.error} onChange={(e) => signIn.setCode(e.target.value)} />
      <Button type="submit" size="lg" block loading={signIn.flow.is("checking")}>Sign in</Button>
      <ResendCode onResend={signIn.resend} />
      <TextButton onClick={signIn.restart} className="self-center text-small">Use a different email</TextButton>
    </form>
  );
}
