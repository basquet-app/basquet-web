"use client";

import { useAuth } from "@/hooks/useAuth";
import { EmailStep } from "./EmailStep";
import { SignInCard } from "./SignInCard";
import type { SignInOptions } from "./useEmailSignIn";

const NOT_SET_UP = "Sign-in isn’t set up here yet. Add NEXT_PUBLIC_PRIVY_APP_ID to .env.local and restart. You can still browse baskets.";

// Without a Privy app ID the same card shows, switched off, with a note for whoever runs the app.
export function SignInGate({ bare, next, onDone }: SignInOptions & { bare?: boolean }) {
  if (useAuth().configured) return <SignInCard bare={bare} next={next} onDone={onDone} />;
  return <EmailStep email="" onEmail={() => undefined} onSubmit={() => undefined} disabled note={NOT_SET_UP} bare={bare} />;
}
