"use client";

import { CodeStep } from "./CodeStep";
import { EmailStep } from "./EmailStep";
import { useEmailSignIn, type SignInOptions } from "./useEmailSignIn";

// Apple, Google, or email then the 6-digit code; Privy makes a wallet on Base for anyone new.
export function SignInCard({ bare, next, onDone }: SignInOptions & { bare?: boolean }) {
  const signIn = useEmailSignIn({ next, onDone });
  const { flow } = signIn;
  if (flow.is("code") || flow.is("checking")) return <CodeStep signIn={signIn} bare={bare} />;
  return <EmailStep email={signIn.email} onEmail={signIn.setEmail} onSubmit={signIn.send} error={signIn.error} sending={flow.is("sending")} bare={bare} next={next} />;
}
