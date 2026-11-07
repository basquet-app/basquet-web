"use client";

import { useState, type FormEvent } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/TextField";
import { useFlow } from "@/hooks/useFlow";
import { simulateRequest } from "@/lib/simulate";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignInCard() {
  const flow = useFlow<"email" | "sending" | "sent">("email");
  const [email, setEmail] = useState("nia@hey.com");
  const [touched, setTouched] = useState(false);
  const error = touched && !EMAIL.test(email) ? "Enter a valid email address." : undefined;

  async function submit(event: FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (!EMAIL.test(email)) return;
    flow.setStep("sending");
    await simulateRequest();
    flow.setStep("sent");
  }

  if (flow.is("sent")) {
    return (
      <div className="glass glass-rim flex w-full max-w-110 flex-col gap-3 rounded-xl px-8 pt-9 pb-7 text-left">
        <h1 className="text-display">Check your email</h1>
        <p className="text-lead text-ink-2">We sent a 6-digit code to {email}. It expires in 10 minutes.</p>
        <Button variant="tertiary" size="lg" onClick={flow.reset}>Use a different email</Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="glass glass-rim flex w-full max-w-110 flex-col gap-4 rounded-xl px-6 pt-9 pb-7 text-left sm:px-8">
      <h1 className="text-display">Sign in to Basquet</h1>
      <p className="-mt-1.5 text-lead text-ink-2">Use your email. We’ll send a 6-digit code, no password needed.</p>
      <TextField label="Email" type="email" autoComplete="email" value={email} error={error} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)} />
      <Button type="submit" size="lg" block loading={flow.is("sending")}>Send code</Button>
      <div className="flex items-center gap-3 text-small text-ink-3 before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">or</div>
      <Button size="lg" block variant="secondary" leading={<BrandIcon name="apple" />}>Continue with Apple</Button>
      <Button size="lg" block variant="tertiary" icon="wallet">Connect a Base wallet</Button>
      <p className="mt-1 text-center text-caption text-ink-2">By continuing you agree to the Terms and Privacy Policy.</p>
    </form>
  );
}
