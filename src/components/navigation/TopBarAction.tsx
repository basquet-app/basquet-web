"use client";

import { DepositButton } from "@/components/wallet/DepositButton";
import { SignInButton } from "@/features/auth/SignInButton";
import { useSignedIn } from "@/hooks/useSignedIn";

// The top bar's main button: Deposit once you're signed in, Sign in before that.
export function TopBarAction() {
  return useSignedIn() ? <DepositButton /> : <SignInButton />;
}
