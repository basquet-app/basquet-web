"use client";

import { CodeStep } from "./CodeStep";
import { EmailStep } from "./EmailStep";
import { useEmailSignIn } from "./useEmailSignIn";

// Email, then the 6-digit code; Privy makes a wallet on Base for anyone new.
export function SignInCard() {
  const signIn = useEmailSignIn();
  const { flow } = signIn;
  if (flow.is("code") || flow.is("checking")) return <CodeStep signIn={signIn} />;
  return <EmailStep email={signIn.email} onEmail={signIn.setEmail} onSubmit={signIn.send} error={signIn.error} sending={flow.is("sending")} />;
}
